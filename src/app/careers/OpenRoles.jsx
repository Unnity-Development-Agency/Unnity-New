"use client";

import { useState } from "react";
import TeamSlider from "./TeamSlider";
import { ArrowRight, ArrowUpRight, CodeXml, Megaphone, Palette, Users, Search, X } from "lucide-react";
import { followCardPointer } from "../components/cardPointer";
import "../components/card-effects.css";

const roles = [
  {
    title: "Performance Marketing Specialist", department: "Marketing", skills: ["Meta Ads", "Google Ads"],
    description: "Run Meta and Google Ads campaigns, test new creatives and use conversion data to decide where to spend the next rupee.",
  },
  {
    title: "Video Editor", department: "Creative", skills: ["Video editing", "Sound design"],
    description: "Turn raw footage into reels and brand films. Work with writers and designers to get the opening, pacing and sound right.",
  },
  {
    title: "Full-Stack Developer", department: "Development", skills: ["Shopify", "Frontend", "Backend"],
    description: "Build Shopify storefronts, customise themes and connect web apps to APIs and databases.",
  },
  {
    title: "App Developer", department: "Development", skills: ["Android", "iOS"],
    description: "Build mobile apps for Android and iOS. Collaborate with designers, test on real devices and improve each release.",
  },
  {
    title: "HR Executive", department: "Human Resources", skills: ["Recruitment", "Onboarding"],
    description: "Coordinate interviews, guide new teammates through onboarding and help people get answers to everyday workplace questions.",
  },
  {
    title: "Graphic Designer", department: "Creative", skills: ["Brand identity", "Campaign design"],
    description: "Develop visual identities and design campaign artwork, social posts and ads that feel unmistakably like the brand.",
  },
  {
    title: "Social Media Executive", department: "Marketing", skills: ["Content planning", "Copywriting"],
    description: "Plan content calendars, write captions and work with the creative team to turn audience feedback into the next post.",
  },
];

const teams = {
  Marketing: { icon: Megaphone, tone: "peach" },
  Creative: { icon: Palette, tone: "rose" },
  Development: { icon: CodeXml, tone: "blue" },
  "Human Resources": { icon: Users, tone: "sage" },
};

const departments = ["All roles", ...new Set(roles.map(role => role.department))];

function applicationLink(title, email) {
  const subject = encodeURIComponent(`Application for ${title} at Unnity Media`);
  const body = encodeURIComponent(`Hi Unnity team,\n\nI’d like to apply for the ${title} role.\n\nAbout me and my experience:\n\nCV or portfolio link:\n\nName:\nPhone:\n`);
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export default function OpenRoles({ email }) {
  const [active, setActive] = useState(departments[0]);
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/);
  const matches = roles.filter(({ title, department, skills, description }) => {
    const text = [title, department, ...skills, description].join(" ").toLowerCase();
    return words.every(word => text.includes(word));
  });
  const visible = matches.filter(role => active === departments[0] || role.department === active);

  function search(event) {
    event.preventDefault();
    document.getElementById("open-roles").focus({ preventScroll: true });
    document.getElementById("open-roles").scrollIntoView({ block: "start" });
  }

  return (
    <>
      <div className="career-banner">
        <header className="careers-intro">
          <h1>Find your role at <span>Unnity</span></h1>
          <form className="career-search" role="search" onSubmit={search}>
            <Search size={18} aria-hidden="true" />
            <input type="search" aria-label="Search by role or skill" placeholder="Role or skill"
              value={query} onChange={event => {
                setQuery(event.target.value);
                setActive(departments[0]);
              }} />
            <button aria-label="View matching roles" type="submit"><ArrowRight size={19} /></button>
          </form>
          <div className="career-examples">
            <span>Try</span>
            {["Shopify", "Video editing", "Meta Ads"].map(skill => (
              <button key={skill} onClick={() => {
                setQuery(skill);
                setActive(departments[0]);
              }}>{skill}</button>
            ))}
          </div>
        </header>
        <TeamSlider />
      </div>
      <section id="open-roles" tabIndex={-1} className="career-list" aria-labelledby="roles-heading">
        <div className="career-tools">
          <h2 id="roles-heading">Open roles <sup>{visible.length}</sup></h2>
          <select aria-label="Filter by department" value={active} onChange={event => setActive(event.target.value)}>
            {departments.map(name => <option key={name}>{name}</option>)}
          </select>
          <div role="group" aria-label="Filter by department" className="career-filters">
            {departments.map(name => (
              <button key={name} type="button" aria-pressed={active === name}
                onClick={() => setActive(name)}>
                {name}
                <span aria-hidden="true">{name === departments[0] ? matches.length : matches.filter(role => role.department === name).length}</span>
              </button>
            ))}
          </div>
          <span className="sr-only" aria-live="polite">{visible.length} open {visible.length === 1 ? "position" : "positions"}</span>
        </div>
        {query.trim() && (
          <div className="career-results">
            <span>{visible.length ? "Results" : "No roles found"} for “{query.trim()}”</span>
            <button onClick={() => { setQuery(""); setActive(departments[0]); }}>Clear search <X size={15} /></button>
          </div>
        )}
        <ul>
          {visible.map(({ title, description, skills, department }) => {
            const { icon: Icon, tone } = teams[department];
            return (
              <li key={title}>
                <a className="career-role service-hover-card" data-tone={tone} onPointerMove={followCardPointer}
                  href={applicationLink(title, email)}>
                  <span className="expertise-sheen" aria-hidden="true" />
                  <div className="career-team">
                    <span className="expertise-icon"><Icon size={18} aria-hidden="true" /></span>
                    {department}
                  </div>
                  <div className="career-info">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className="career-skills">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
                  </div>
                  <span className="career-apply expertise-card-link">Apply<span className="sr-only"> by email for {title}</span> <ArrowUpRight size={18} aria-hidden="true" /></span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
