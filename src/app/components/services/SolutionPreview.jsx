import "./social-preview.css";
import Image from "next/image";
import { AudioLines, BatteryFull, CalendarDays, Check, ChevronRight, Clock3, Heart, LockKeyhole, Mail, MapPin, Menu, Plus, Search, Signal, Star, Wifi } from "lucide-react";
import CardLogo from "../CardLogo";

function Browser({ address, children }) {
  return (
    <div className="preview-browser">
      <div className="preview-chrome"><i /><i /><i /><span><LockKeyhole />{address}</span></div>
      {children}
    </div>
  );
}

function Phone({ children }) {
  return (
    <div className="preview-phone">
      <div className="preview-status">9:41 <Signal /><Wifi /><BatteryFull /></div>
      {children}
    </div>
  );
}

function Site({ shop }) {
  const project = shop ? "donmiller" : "kurjalaw";
  return (
    <>
      <Browser address={shop ? "Donmiller" : "Kurja Law"}>
        <Image src={`/images/services/${project}-preview.webp`} width={1560} height={872} alt="" unoptimized />
      </Browser>
      {shop ? (
        <Phone>
          <div className="preview-order">
            <Image src="/images/services/donmiller-leather.webp" alt="" width={900} height={900} unoptimized />
            <strong>Leather essentials</strong>
            <small>Chestnut · Qty 1</small>
            <b><Check /> Order confirmed</b>
            <em>Track order</em>
          </div>
        </Phone>
      ) : (
        <Phone>
          <div className="preview-law"><b>Kurja Law <Menu /></b><strong>For disputes<br />that demand<br />precision.</strong><span>Book a consultation</span></div>
        </Phone>
      )}
    </>
  );
}

function Portal() {
  return (
    <Browser address="Citizen services / My applications">
      <div className="preview-portal">
        <div><b>Citizen services</b><span>Dashboard</span><span>Applications</span><span>Documents</span><span>Help centre</span></div>
        <div>
          <b>My applications <span><Plus /> New application</span></b>
          <div className="preview-metrics"><span>Submitted<strong>12</strong></span><span>In review<strong>03</strong></span><span>Approved<strong>09</strong></span></div>
          <small>Recent applications <Search /></small>
          {["Business registration", "Address update", "Document request"].map((title, i) => (
            <div className="preview-record" key={title}>{title}<small>REF–42{8 - i}</small><i>{i ? "In review" : "Approved"}</i><ChevronRight /></div>
          ))}
        </div>
      </div>
    </Browser>
  );
}

function Booking() {
  return (
    <>
      <Phone>
        <div className="preview-tour">
          <Image src="/images/services/delhi-tour.webp" width={740} height={463} alt="" unoptimized />
          <Heart />
          <small><MapPin /> Nizamuddin, Delhi</small>
          <strong>Humayun’s Tomb<br />Heritage Walk</strong>
          <span><Star /> 4.9　 ·　 <Clock3 /> 2 hours</span>
          <b>Select a time</b>
          <div><i>9:00 AM</i><i>10:00 AM</i></div>
          <b>₹850 <small>/ person</small></b>
          <em>Reserve your spot</em>
        </div>
      </Phone>
      <Phone>
        <div className="preview-ticket">
          <Check />
          <strong>Booking confirmed</strong>
          <small>Ticket ID · DL 84271</small>
          <section>
            <Image src="/images/services/delhi-tour.webp" width={740} height={463} alt="" unoptimized />
            <b>Heritage Walk</b>
            <span><CalendarDays /> Sat, 12 Dec · 10:00 AM</span>
            <span><MapPin /> West Gate, Humayun’s Tomb</span>
            <div className="preview-barcode" />
            <small>2 guests　 ·　 ₹1,700 paid</small>
          </section>
          <em>Add to calendar</em>
        </div>
      </Phone>
    </>
  );
}

function Assistant() {
  return (
    <>
    <div className="demo-chat">
      <div className="assistant-head"><div className="demo-orb" /><b>Personal assistant<small>Calendar connected</small></b><AudioLines /></div>
      <span>When is my next meeting?</span>
      <div className="assistant-event">
        <CalendarDays /><div><b>Design review</b><small>Today · 3:00 – 3:30 PM</small><small>Project team · Video call</small></div>
      </div>
      <div className="assistant-actions"><span>Show agenda</span><span>Remind me in 10 min</span></div>
      <div className="demo-input">Ask a follow-up <AudioLines /></div>
    </div>
    <Phone>
      <div className="preview-agenda">
        <CalendarDays />
        <strong>My day</strong>
        <small>Today · 3 events</small>
        <b>3:00 PM<span>Design review</span></b>
        <b>4:15 PM<span>Team check-in</span></b>
        <b>5:30 PM<span>Weekly recap</span></b>
        <em>Join next call</em>
      </div>
    </Phone>
    </>
  );
}

function Workflow() {
  return (
    <div className="demo-flow">
      <b>Website lead routing <i>● Active</i></b>
      <svg viewBox="0 0 500 300" fill="none">
        <path d="M126 148H241 M266 148H294 Q315 148 315 128V94 Q315 74 335 74H406 M266 148H294 Q315 148 315 168V212 Q315 232 335 232H406" />
      </svg>
      <span><Mail />New enquiry<small>Form submitted</small></span>
      <span><CardLogo brand="hubspot" />Update CRM<small>Lead created</small></span>
      <span><CardLogo brand="googlesheets" />Save contact<small>Row added</small></span>
      <span><CalendarDays />Follow up<small>Tomorrow, 10 AM</small></span>
      <div><Check /> Workflow completed · 4 steps</div>
    </div>
  );
}

const posts = [
  { src: "/images/services/social-outdoor.webp", format: "Post", day: "Mon 07", label: "Everyday fits" },
  { src: "/AiVideos/posters/cupid-velvet.jpg", format: "Reel", day: "Wed 09", label: "Velvet in motion" },
  { src: "/images/services/social-velvet.webp", format: "Story", day: "Fri 11", label: "Shop the drop" },
];

function SocialPreview({ type }) {
  const isProfile = type === "presence";
  const collection = type === "launch";
  const isReel = type === "reels";
  const cover = collection ? "/images/services/social-studio.webp" : posts[isProfile ? 0 : 1].src;
  const titles = {
    presence: "Profile preview", calendar: "Publishing calendar", reels: "Reel editor",
    launch: "Launch campaign", community: "Social inbox", report: "Campaign insights",
  };
  return (
    <div className={`social-demo social-${type}`}>
      <Browser address={"Cupid Clothings  /  " + titles[type]}>
        <div className="social-workspace">
          <div className="social-top">
            <Image src="/images/services/cupid-official-logo.svg" width={96} height={40} alt="" unoptimized />
            <small>Campaign concept</small>
            <CardLogo brand={type === "calendar" ? "meta" : "instagram"} />
          </div>
          {isProfile && <>
            <strong>Cupid Clothings</strong>
            <small>Everyday comfort · Womenswear</small>
            <div className="social-grid">{posts.map(post => <Image key={post.src} src={post.src} width={240} height={300} unoptimized alt="" />)}</div>
          </>}
          {type === "calendar" && <>
            <strong>December schedule</strong>
            {posts.map(post => <div key={post.day} className="social-entry">
              <b>{post.day}</b><Image src={post.src} width={80} height={80} alt="" unoptimized />
              <span>{post.label}<small>{post.format}</small></span><Check />
            </div>)}
          </>}
          {isReel && <>
            <strong>Velvet in motion</strong><small>Vertical reel · 9:16</small>
            <div className="social-track">{[1, 2, 3, 4, 5].map(n => <Image key={n} src={posts[1].src} width={96} height={130} alt="" unoptimized />)}</div>
            <div className="social-audio">{Array.from({ length: 54 }, (_, i) => <i key={i} style={{ height: 18 + 80 * Math.abs(Math.sin(i * .79) * Math.cos(i * .27)) + "%" }} />)}</div>
            <small>00:00　　　　　　　　　　　　00:15</small>
          </>}
          {collection && <>
            <strong>Velvet pants</strong><small>Winter collection · Launch day</small>
            <div className="social-launch-post">
              <Image src="/images/services/social-wine.webp" alt="" width={220} height={300} unoptimized />
              <div><b>Shop the look</b><small>Relaxed fit · Wine</small><span>View collection ↗</span></div>
            </div>
          </>}
          {type === "community" && <>
            <strong>Inbox</strong><small>Sample conversation</small>
            <div className="social-bubble">Where can I check the fit of the velvet pants?</div>
            <div className="social-bubble reply">Open the size chart on the product page. I’ll send you the link.</div>
            <div className="social-reply">Write a reply <Mail /></div>
          </>}
          {type === "report" && <>
            <strong>Content performance</strong><small>Sample data · Last 7 days</small>
            <div className="social-bars">{[34,52,39,78,55,98,73].map((n,i) => <i key={i} style={{ height: n + "%" }} />)}</div>
            <div className="social-stats"><span>Reach<b>24.8K</b></span><span>Saves<b>782</b></span><span>Shares<b>416</b></span></div>
          </>}
        </div>
      </Browser>
      <Phone>
        <div className="social-story">
          {isReel ? <video muted loop playsInline preload="none" poster={cover} src="/AiVideos/Cupid2.webm" /> :
            <Image src={cover} alt="" fill unoptimized />}
          <div><CardLogo brand="instagram" /> Cupid Clothings</div>
          <span><Heart /><Mail /><ChevronRight /></span>
        </div>
      </Phone>
    </div>
  );
}

function ProjectPreview({ service, image, index, title }) {
  return (
    <>
      <Phone>
        <div className="project-cover">
          <Image src={image} alt="" fill unoptimized />
          <span>{service.name}</span>
          <strong>{title}</strong>
        </div>
      </Phone>
      <Phone>
        <div className="project-plan">
          <CardLogo service={service.slug} />
          <strong>{service.name}</strong>
          {service.signals.map((signal, i) => <span key={signal} data-selected={i === index}><Check />{signal}</span>)}
          <em>View plan</em>
        </div>
      </Phone>
    </>
  );
}

export default function SolutionPreview({ type, ...props }) {
  switch (type) {
    case "brand": return <Site />;
    case "commerce": return <Site shop />;
    case "portal": return <Portal />;
    case "phone": return <Booking />;
    case "ai": return <Assistant />;
    case "flow": return <Workflow />;
    case "project": return <ProjectPreview {...props} />;
    default: return <SocialPreview type={type} />;
  }
}
