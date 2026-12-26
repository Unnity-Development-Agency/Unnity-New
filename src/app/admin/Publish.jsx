import { useEffect, useRef, useState } from "react";
import Loader from "./Loader";
import { AlertTriangle, Upload } from "lucide-react";
import { apiRequest } from "@/lib/api.mjs";

export function postSettings(path, body) {
  return apiRequest("cms" + path, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export default function Publish({ buttonRef, data, disabled, onComplete, ask }) {
  const dialog = useRef(null);
  const attempt = useRef({ id: 0 });
  const [seconds, setSeconds] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [schedule, setSchedule] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const count = data?.changes.length || 0;
  const revision = data?.revision;

  useEffect(() => {
    const modal = dialog.current;
    const active = attempt.current;
    return () => { active.id++; modal.close(); };
  }, []);

  function cancel() {
    attempt.current.id++;
    dialog.current.close();
    setSchedule(false); setDate(""); setTime("");
    setSeconds(null);
    setError("");
  }

  async function finish(path, token, at) {
    setBusy(true);
    try {
      const result = await postSettings(path, { revision, token, at });
      cancel();
      onComplete(result, path);
    } catch (e) {
      setSeconds(null);
      setError(e.message);
      if (!dialog.current.open) dialog.current.showModal();
    } finally { setBusy(false); }
  }

  async function confirmPublish() {
    const id = ++attempt.current.id;
    setError("");
    setSeconds(6);
    try {
      const { token } = await postSettings("/confirm", { revision });
      for (let n = 5; n >= 0; n--) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (id !== attempt.current.id) return;
        setSeconds(n);
      }
      await finish("/publish", token);
    } catch (e) {
      if (id !== attempt.current.id) return;
      setSeconds(null);
      setError(e.message);
    }
  }

  return <>
    <div className="ml-auto flex items-center gap-3">
      <span className="hidden text-xs text-zinc-500 md:block">{count ? count + " pending " + (count === 1 ? "change" : "changes") : "No pending changes"}</span>
      <button ref={buttonRef} disabled={!count || disabled || busy} onClick={() => dialog.current.showModal()}
        title={disabled ? "Save your current edits first" : "Review all saved drafts"}
        className="studio-publish flex items-center gap-2 rounded-md bg-emerald-700 px-3 py-2 text-xs font-medium text-white">
        <Upload size={15}/> Publish changes {count > 0 && <span className="md:hidden">({count})</span>}
      </button>
    </div>
    <dialog ref={dialog} aria-labelledby="publish-heading" className="studio-dialog m-auto w-[430px] max-w-[94vw] rounded-md bg-white p-6 shadow-xl"
      onCancel={e => { e.preventDefault(); if (!busy) cancel(); }}>
      <AlertTriangle size={24} className="mb-3 text-amber-600"/>
      <h2 id="publish-heading" className="text-lg font-semibold">Publish saved changes</h2>
      <p className="my-3 text-zinc-600">This replaces the local site settings. URL updates can redirect existing links. Production still needs a rebuild and deployment.</p>
      <ul className="max-h-[25vh] overflow-auto rounded-md bg-zinc-50 p-3 text-xs leading-6 wrap-anywhere">
        {data?.changes.map(label => <li key={label}>{label}</li>)}
      </ul>
      <div className="my-4 grid grid-cols-2 gap-1 rounded-md bg-zinc-100 p-1">
        {["Publish Now","Schedule Publish"].map((label,i) => <button key={label} disabled={busy || seconds !== null}
          aria-pressed={schedule === Boolean(i)} onClick={() => {setSchedule(Boolean(i)); setError("");}}
          className="rounded-md py-2 font-semibold aria-pressed:bg-white aria-pressed:text-zinc-900 aria-pressed:shadow-sm">{label}</button>)}
      </div>
      {schedule ? <>
        <div className="grid grid-cols-2 gap-3 font-semibold">
          <label>Date<input type="date" className="mt-1 block w-full rounded-md border p-2" value={date} onChange={e=>setDate(e.target.value)} onClick={e=>e.currentTarget.showPicker?.()}/></label>
          <label>Time<input type="time" className="mt-1 block w-full rounded-md border p-2" value={time} onChange={e=>setTime(e.target.value)}/></label>
        </div>
        <p className="my-3 text-zinc-600">{Intl.DateTimeFormat().resolvedOptions().timeZone} - Saved changes move to Schedule. Keep the backend running for on-time publishing.</p>
      </> : <p className="my-4 text-zinc-600">After confirmation, changes publish in six seconds. Cancel keeps your draft.</p>}
      {error && <p role="alert" className="mb-3 text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center justify-end gap-2">
        {seconds === null && !busy && <button className="mr-auto text-xs text-zinc-500 underline" onClick={() => {
          cancel();
          ask({ title:"Discard all drafts?", text:"This removes every pending change. Published settings stay unchanged.", action:"Discard all", run:() => finish("/discard") });
        }}>Discard drafts</button>}
        <button disabled={busy} onClick={cancel} className="rounded-md bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700">Cancel</button>
        <button disabled={busy || seconds !== null} onClick={() => {
          if (!schedule) return confirmPublish();
          const at = new Date(date + "T" + time);
          if (!date || !time || !(at > new Date())) return setError("Choose a future date and time.");
          return finish("/schedule", undefined, at.toISOString());
        }} className="min-w-28 rounded-md bg-zinc-900 px-4 py-2 font-medium text-white tabular-nums" aria-live="polite">
          {busy ? <Loader compact label="Saving…"/> : schedule ? "Confirm schedule" : seconds === null ? "Confirm" : "Confirm · " + seconds + "s"}
        </button>
      </div>
    </dialog>
  </>;
}
