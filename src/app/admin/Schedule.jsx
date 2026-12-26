import "./calendar.css";
import { useEffect, useState } from "react";
import { CalendarClock, History, Clock3, CircleCheck, CircleAlert, ChevronLeft, ChevronRight, CalendarDays, ArrowRight, ListFilter } from "lucide-react";
import { apiRequest } from "@/lib/api.mjs";

const format = new Intl.DateTimeFormat("en-IN", { dateStyle:"medium", timeStyle:"short" });

function remaining(at, now) {
  const minutes = Math.ceil((at - now) / 60000);
  if (minutes <= 0) return "Due now";
  const hours = Math.floor(minutes / 60);
  return "In " + (hours ? hours + "h " : "") + minutes % 60 + "m";
}

export default function Schedule({ data, refresh, openEditor, openPublish }) {
  const [now, setNow] = useState(Date.now);
  const [week,setWeek] = useState(0);
  const [selected,pick] = useState("");
  const [status,filter] = useState("All");
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    if (data.preview) return;
    let active = true;
    const timer = setInterval(async () => {
      setNow(Date.now());
      try {
        const result = await apiRequest("cms");
        if (!active) return;
        refresh(old => old.revision < result.revision ? result : old);
        setOffline(false);
      } catch { if (active) setOffline(true); }
    }, 10000);
    return () => { active = false; clearInterval(timer); };
  }, [refresh, data.preview]);
  const jobs = data.jobs || [];
  const upcoming = jobs.filter(j => !j.finished).sort((a,b) => a.at - b.at);
  const history = jobs.filter(j => j.finished).sort((a,b) => b.finished - a.finished);
  const day = stamp=>new Date(stamp).toDateString();
  const days = Array.from({length:7},(_,i)=>{
    const d = new Date(now);
    d.setDate(d.getDate() - (d.getDay()+6)%7 + week*7 + i);
    return d;
  });
  const inDay = job=>!selected || selected===day(job.at);
  const queue = upcoming.filter(inDay);
  const finished = history.filter(inDay);
  const records = finished.filter(job=>status==="All" || status===job.status);
  const next = upcoming[0];
  function move(offset) {
    setWeek(offset);
    pick("");
  }
  return <div className="publish-calendar">
    {offline && <p role="alert">Cannot refresh the schedule. Check the backend connection.</p>}
    <section className="calendar-panel">
      <div className="calendar-info">
        <div><CalendarDays size={20}/><strong>{month.format(days[0])}{days[0].getMonth()!==days[6].getMonth() && " – "+month.format(days[6])}</strong></div>
        <div><button aria-label="Previous week" onClick={()=>move(week-1)}><ChevronLeft size={16}/></button>
          <button onClick={()=>move(0)}>This week</button>
          <button aria-label="Next week" onClick={()=>move(week+1)}><ChevronRight size={16}/></button></div>
      </div>
      <div className="week-grid">
        {days.map(d=>{
          const count = jobs.filter(job=>day(job.at)===day(d)).length;
          return <button key={day(d)} aria-pressed={selected===day(d)} aria-current={day(now)===day(d)?"date":undefined}
            aria-label={day(d)+", "+count+" tasks"} onClick={()=>pick(selected===day(d)?"":day(d))}>
            <span>{weekday.format(d)}</span>
            <strong>{d.getDate()}</strong>
            <small>{count>0 && <>{count}<span> {count===1?"task":"tasks"}</span></>}</small>
          </button>;
        })}
      </div>
      <div className="calendar-info calendar-note">
        <div><Clock3 size={15}/>{format.resolvedOptions().timeZone} · {selected || "All dates"}</div>
        {selected ? <button onClick={()=>pick("")}>Show all dates</button> : <span>Select a day to filter tasks</span>}
      </div>
    </section>
    <section>
      <div className="calendar-info calendar-heading">
        <h2><CalendarClock size={19}/>Upcoming <small>{queue.length}</small></h2>
        {data.changes.length>0 && <button onClick={openPublish}>Review draft <ArrowRight size={15}/></button>}
      </div>
      {queue.map(job=><Task key={job.id} job={job} next={job===next} now={now}/>)}
      {!queue.length && <div className="calendar-empty">
        <CalendarClock size={26}/>
        <div><strong>{selected?"No tasks scheduled for this date":"No upcoming publishes"}</strong>
          <p>{selected?"Select another day or show all dates.":"Save a draft, open Publish changes and choose Schedule Publish."}</p></div>
        {!selected && !data.changes.length && <button onClick={openEditor}>Open page editor <ArrowRight size={15}/></button>}
      </div>}
    </section>
    <section>
      <div className="calendar-info calendar-heading">
        <h2><History size={19}/>Schedule history <small>{records.length}</small></h2>
        <div className="calendar-tabs"><ListFilter size={15}/>
          {["All","Published","Conflict"].map(key=><button key={key} aria-pressed={status===key} onClick={()=>filter(key)}>{key}</button>)}
        </div>
      </div>
      {records.map(job=><Task key={job.id} job={job} now={now}/>)}
      {!records.length && <p className="calendar-empty">{history.length?"No tasks match these filters.":"Completed tasks and conflicts will appear here."}</p>}
    </section>
    <p className="calendar-foot">The backend publishes locally and checks overdue tasks after a restart. Production requires a rebuild and deployment.</p>
  </div>;
}

const month = new Intl.DateTimeFormat("en-IN",{month:"long",year:"numeric"});
const weekday = new Intl.DateTimeFormat("en-IN",{weekday:"short"});

function Task({job,next,now}) {
  const Icon = !job.finished ? CalendarClock : job.status==="Published" ? CircleCheck : CircleAlert;
  return <article className="calendar-task" data-status={job.status}>
    <div><strong>{format.format(job.at)}</strong>
      <p>{job.finished ? "Processed "+format.format(job.finished) : remaining(job.at,now)}</p></div>
    <div>{job.changes[0]}
      {job.changes.length>1 && <details><summary>View {job.changes.length-1} more</summary>
        {job.changes.slice(1).map(change=><p key={change}>{change}</p>)}
      </details>}
      {job.status==="Conflict" && <p>Skipped because content changed. Review the latest edits before scheduling again.</p>}
    </div>
    <span><Icon size={15}/>{next?"Next publish":job.status}</span>
  </article>;
}
