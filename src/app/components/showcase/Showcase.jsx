"use client";

import { publicPath } from "@/lib/routes";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import data from "./showcase-data.json";
import "./showcase.css";
import { followCardPointer } from "../cardPointer";

const HOVER_TONES = ["sage", "peach", "blue", "lilac", "rose", "mint", "sand", "lavender"];

export default function Showcase() {
  const [active, setActive] = useState("all");
  const [project, setProject] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const firstExtra = useRef(null);
  const tabs = useRef(null);
  const dialog = useRef(null);
  const projects = data.projects.filter(
    (item) => active === "all" || item.categoryIds.includes(active),
  );
  const visibleProjects = showAll ? projects : projects.slice(0, 8);

  useEffect(() => {
    if (!showAll || !firstExtra.current) return;
    firstExtra.current.focus({ preventScroll: true });
    firstExtra.current.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
  }, [showAll]);

  useEffect(() => {
    if (!project) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [project]);

  function select(category, button) {
    setActive(category);
    setShowAll(false);
    const container = tabs.current;
    const bounds = container.getBoundingClientRect();
    const rect = button.getBoundingClientRect();
    container.scrollTo({
      left:
        container.scrollLeft +
        rect.left -
        bounds.left -
        (bounds.width - rect.width) / 2,
      behavior: motion(),
    });
  }
  function motion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";
  }
  function preview(item) {
    setProject(item);
    dialog.current.showModal();
  }

  return (
    <section
      className="work-showcase"
      id="showcase"
      aria-labelledby="showcase-heading"
    >
      <div className="work-showcase-heading">
        <div>
          <p className="work-eyebrow">{data.eyebrow}</p>
          <h2 id="showcase-heading">
            {data.title}
            {data.titleAccent && (
              <>
                {" "}
                <span>{data.titleAccent}</span>
              </>
            )}
          </h2>
        </div>
        <p>{data.description}</p>
      </div>
      <div
        className="work-tabs"
        role="tablist"
        aria-label="Work categories"
        ref={tabs}
      >
        {data.categories.map((category, index) => (
          <button
            key={category.id}
            id={`work-tab-${category.id}`}
            type="button"
            role="tab"
            aria-selected={active === category.id}
            aria-controls="work-panel"
            tabIndex={active === category.id ? 0 : -1}
            onClick={(event) => select(category.id, event.currentTarget)}
            onKeyDown={(event) => {
              if (
                !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)
              )
                return;
              event.preventDefault();
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? data.categories.length - 1
                    : (index +
                        (event.key === "ArrowRight" ? 1 : -1) +
                        data.categories.length) %
                      data.categories.length;
              const button = tabs.current.children[next];
              button.focus({ preventScroll: true });
              select(data.categories[next].id, button);
            }}
          >
            {category.label}
            <span>
              {category.id === "all"
                ? data.projects.length
                : data.projects.filter((item) =>
                    item.categoryIds.includes(category.id),
                  ).length}
            </span>
          </button>
        ))}
      </div>
      <p className="work-mobile-hint">Swipe to explore projects &rarr;</p>
      <div
        id="work-panel"
        role="tabpanel"
        aria-labelledby={`work-tab-${active}`}
        tabIndex={0}
      >
        <div className="work-track" key={active}>
          {visibleProjects.map((item, index) => (
            <article
              className="work-card"
              key={item.id}
              ref={index === 8 ? firstExtra : undefined}
              tabIndex={-1}
              data-hover-tone={HOVER_TONES[data.projects.indexOf(item) % HOVER_TONES.length]}
              onPointerMove={followCardPointer}
              data-scroll-preview={item.scrollPreview || undefined}
              style={
                item.scrollPreview
                  ? {
                      "--work-scroll-duration": `${item.scrollDuration || 14}s`,
                    }
                  : undefined
              }
            >
              <span className="work-card-sheen" aria-hidden="true" />
              <div className="work-thumbnail" data-fit={item.imageFit}>
                <Image
                  src={item.thumbnail}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 650px) 78vw, (max-width: 1000px) 46vw, (max-width: 1300px) 23vw, 300px"
                  style={{
                    objectPosition: item.scrollPreview
                      ? undefined
                      : item.imagePosition,
                    objectFit: item.imageFit || "cover",
                  }}
                />
                <div className="work-image-shade" />

                <div className="work-image-heading">
                  <h3>{item.brand}</h3>
                </div>
                {item.workUrl ? (
                  <a
                    className="work-view"
                    href={item.workUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View work: ${item.brand}`}
                  >
                    View work <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <button
                    className="work-view"
                    type="button"
                    onClick={() => preview(item)}
                    aria-label={`View work: ${item.brand}`}
                  >
                    View work <ArrowUpRight size={16} />
                  </button>
                )}
              </div>
              <div className="work-card-info">
                <p className="work-category">
                  <span className="work-index">{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                  {item.isConcept ? " \u00b7 Concept" : ""}
                </p>
                <h3 className="work-project-title">{item.title}</h3>
                <p className="work-description">{item.description}</p>
                <div className="work-card-actions">
                  {item.liveUrl ? (
                    <a
                      className="work-explore"
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Explore more <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="work-explore"
                      onClick={() => preview(item)}
                    >
                      Explore more <ArrowUpRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {visibleProjects.length < projects.length && (
        <div className="work-load-more">
          <button type="button" onClick={() => setShowAll(true)} aria-controls="work-panel">
            Explore more <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
      )}
      <div className="work-footer">
        <span aria-live="polite">Showing {visibleProjects.length} of {projects.length} projects</span>
        <a className="work-contact" href={publicPath("/contact")}>Your project could be next <ArrowUpRight size={18} /></a>
      </div>
      <dialog
        ref={dialog}
        className="work-dialog"
        aria-labelledby="work-preview-title"
        onClose={() => setProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        {project && (
          <>
            <div className="work-dialog-header">
              <div>
                <p className="work-category">
                  {project.label}
                  {project.isConcept ? " · Concept" : ""}
                </p>
                <h3 id="work-preview-title">{project.brand}</h3>
              </div>
              <button
                type="button"
                aria-label="Close work preview"
                onClick={() => dialog.current.close()}
              >
                <X size={20} />
              </button>
            </div>
            {project.videoUrl ? (
              <video
                controls
                playsInline
                preload="metadata"
                poster={project.thumbnail}
                src={project.videoUrl}
              />
            ) : (
              <div className="work-preview-image">
                <Image
                  src={project.thumbnail}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 700px) 90vw, 760px"
                  style={{ objectFit: "contain" }}
                />
              </div>
            )}
            <h4>{project.title}</h4>
            <p className="work-preview-description">{project.description}</p>
            {project.liveUrl && (
              <a
                className="work-explore"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live project <ArrowUpRight size={15} />
              </a>
            )}
          </>
        )}
      </dialog>
    </section>
  );
}
