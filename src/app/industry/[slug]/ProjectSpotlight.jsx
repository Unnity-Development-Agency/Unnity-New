"use client";

import { publicPath } from "@/lib/routes";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import "./project-spotlight.css";

export default function ProjectSpotlight({ work, heading, action }) {
  const preview = useRef(null);
  const { title, image, category, caption, source, description, serviceCopy, tint } = work;
  const openPreview = () => preview.current.showModal();
  return (
    <section className="project-spotlight" aria-labelledby="project-heading" style={{ "--project-tint": tint }}>
      <div className="project-stage">
        <header className="project-intro">
          <h2 id="project-heading">{heading}</h2>
          <p>{caption}</p>
        </header>
        <div className="project-inner">
          <div className="project-heading">
            <p className="svc-eyebrow">{category}</p>
            <h3>{title}</h3>
          </div>
          <button className="project-art" type="button" aria-haspopup="dialog"
            aria-label={`Enlarge ${title} website`} onClick={openPreview}>
            <span className="project-laptop">
              <span className="project-display">
                <Image unoptimized width={1830} height={956} src={image} alt="" />
              </span>
              <span className="project-base" />
            </span>
          </button>
          <div className="project-copy">
            <p>{description}</p>
            <p className="project-services">
              {serviceCopy.map(part => typeof part === "string" ? part : (
                <Link key={part.slug} href={publicPath(`/services/${part.slug}`)}><strong>{part.label}</strong></Link>
              ))}
            </p>
            <a className="project-visit" href={source} target="_blank" rel="noopener noreferrer"
              aria-label={`${action} - ${title} (opens in a new tab)`}>
              {action} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <dialog ref={preview} className="project-preview" aria-label={title + " website design"}
        data-lenis-prevent onClick={event => { if (event.target === event.currentTarget) preview.current.close(); }}>
        <form method="dialog"><span>{title} / {category}</span><button aria-label="Close preview"><X /></button></form>
        <Image unoptimized fill src={image} alt={title + " website, " + category} />
      </dialog>
    </section>
  );
}
