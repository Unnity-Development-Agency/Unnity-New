import "./social-preview.css";
import Image from "next/image";
import { AudioLines, CalendarDays, Check, ChevronRight, FileText, LockKeyhole, Mail, Plus, Search, ShieldCheck, Smartphone } from "lucide-react";
import CardLogo from "../CardLogo";

function Browser({ address, children }) {
  return (
    <div className="preview-browser">
      <div className="preview-chrome"><i /><i /><i /><span><LockKeyhole />{address}</span></div>
      {children}
    </div>
  );
}

function Site({ shop }) {
  const project = shop ? "donmiller" : "kurjalaw";
  return (
    <Browser address={shop ? "donmiller.com" : "kurjalaw.com"}>
      <div className="site-screen">
      <Image src={`/images/services/${project}-preview.webp`} width={1560} height={872} alt="" unoptimized />
      </div>
    </Browser>
  );
}

function MobileApp() {
  return <div className="mobile-app-preview">
    <div className="app-screen app-screen-catalogue"><Image src="/images/services/app-catalogue.webp" width={324} height={720} alt="" unoptimized /></div>
    <div className="app-screen app-screen-home"><Image src="/images/services/app-home.webp" width={324} height={720} alt="" unoptimized /></div>
    <div className="app-screen app-screen-product"><Image src="/images/services/app-product.webp" width={325} height={721} alt="" unoptimized /></div>
    <div className="app-preview-label"><Smartphone /><span>Discover. Choose. Checkout.</span></div>
    <small className="app-preview-credit">App UI reference · MarketKy</small>
  </div>;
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
          <div className="portal-progress"><ShieldCheck /><span><b>Business registration</b><small>Submitted <ChevronRight /> Verified <ChevronRight /> Approved</small></span><Check /></div>
        </div>
      </div>
    </Browser>
  );
}

function Assistant() {
  return (
    <Browser address="Personal assistant / Workspace">
    <div className="demo-chat">
      <div className="assistant-head"><div className="demo-orb" /><b>Personal assistant<small>Calendar connected</small></b><AudioLines /></div>
      <span>When is my next meeting?</span>
      <div className="assistant-event">
        <CalendarDays /><div><b>Design review</b><small>Today · 3:00 – 3:30 PM</small><small>Project team · Video call</small></div>
      </div>
      <div className="assistant-actions"><span>Show agenda</span><span>Remind me in 10 min</span></div>
      <div className="assistant-source"><FileText /><span><b>Ready for your meeting</b><small>Project brief · Notes · Shared files</small></span><Check /></div>
      <div className="demo-input">Ask a follow-up <AudioLines /></div>
    </div>
    </Browser>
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
    </div>
  );
}

function ProjectPreview({ image, title, service }) {
  return (
    <div className="project-cover">
      <Image src={image} alt="" fill unoptimized />
      <span>{service.name}</span>
      <strong>{title}</strong>
    </div>
  );
}

export default function SolutionPreview({ type, ...props }) {
  switch (type) {
    case "brand": return <Site />;
    case "commerce": return <Site shop />;
    case "portal": return <Portal />;
    case "ai": return <Assistant />;
    case "flow": return <Workflow />;
    case "mobile": return <MobileApp />;
    case "project": return <ProjectPreview {...props} />;
    default: return <SocialPreview type={type} />;
  }
}
