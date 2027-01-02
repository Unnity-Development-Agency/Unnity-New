"use client";

import { publicPath } from "@/lib/routes";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { previewSources } from "./previewSources";
import { ArrowUpRight, X } from "lucide-react";
import data from "./showcase-data.json";
import "./showcase.css";
import { followCardPointer } from "../cardPointer";

import "../card-effects.css";

const categories = data.categories.filter(category =>
  category.id === "all" || data.projects.some(item => item.categoryIds.includes(category.id))
);

// Warm one small preview at a time, through the next four cards.
function usePreviewWindow(track, category) {
  const [range, setRange] = useState({ category, end: 0 });
  useEffect(() => {
    const cards = Array.from(track.current.children);
    const warm = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches
      && !navigator.connection?.saveData;
    let end = 0;
    let next = 0;
    let pending = false;
    let stopped = false;
    function loadNext() {
      if (!warm || stopped || pending) return;
      while (next < end) {
        const src = previewSources[cards[next++].dataset.project];
        if (!src) continue;
        pending = true;
        const image = new window.Image();
        image.fetchPriority = "low";
        image.onload = image.onerror = () => {
          pending = false;
          loadNext();
        };
        image.src = src;
        break;
      }
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        end = Math.max(end, Math.min(cards.length, cards.indexOf(entry.target) + 5));
      }
      if (end) {
        setRange({ category, end });
        loadNext();
      }
    }, { rootMargin: "100px 0px" });
    cards.forEach(card => observer.observe(card));
    return () => {
      stopped = true;
      observer.disconnect();
    };
  }, [track, category]);
  return range.category === category ? range.end : 0;
}

function CardImage({ item, cardsOnly, nearby, requested }) {
  return (
    <>
      {(nearby || requested) && (
        <Image
          src={item.scrollPreview ? `/projects/thumbs/${item.id}.webp` : item.thumbnail}
          alt={item.imageAlt}
          loading="eager"
          unoptimized={item.scrollPreview}
          fill
          sizes={cardsOnly
            ? "(max-width: 650px) 92vw, (max-width: 1000px) 46vw, (max-width: 1300px) 23vw, 300px"
            : "(max-width: 650px) 78vw, (max-width: 1000px) 46vw, (max-width: 1300px) 23vw, 300px"}
          style={{ objectPosition: item.imagePosition, objectFit: item.imageFit || "cover" }}
        />
      )}
      {requested && (
        <Image
          className="work-scroll-image"
          src={previewSources[item.id] || item.thumbnail}
          unoptimized
          alt=""
          fill
          sizes="300px"
          loading="eager"
          onLoad={event => { event.currentTarget.dataset.ready = "true"; }}
        />
      )}
    </>
  );
}

export default function Showcase({ cardsOnly = false }) {
  const [previews, setPreviews] = useState([]);
  function requestPreview(item) {
    if (!item.scrollPreview || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPreviews(previous => previous[0] === item.id ? previous :
      [item.id, ...previous.filter(id => id !== item.id)].slice(0, 4));
  }
  const [active, setActive] = useState("all");
  const [project, setProject] = useState(null);
  const track = useRef(null);
  const end = usePreviewWindow(track, active);
  const tabs = useRef(null);
  const dialog = useRef(null);
  const projects = data.projects.filter(
    (item) => active === "all" || item.categoryIds.includes(active),
  );
  const visibleProjects = cardsOnly ? projects : projects.slice(0, 8);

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
      aria-labelledby={cardsOnly ? undefined : "showcase-heading"}
      aria-label={cardsOnly ? "Projects" : undefined}
    >
      {!cardsOnly && (
        <>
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
            {categories.map((category, index) => (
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
                        ? categories.length - 1
                        : (index +
                            (event.key === "ArrowRight" ? 1 : -1) +
                            categories.length) %
                          categories.length;
                  const button = tabs.current.children[next];
                  button.focus({ preventScroll: true });
                  select(categories[next].id, button);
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
        </>
      )}
      <div
        id="work-panel"
        role={cardsOnly ? undefined : "tabpanel"}
        aria-labelledby={cardsOnly ? undefined : `work-tab-${active}`}
        tabIndex={cardsOnly ? undefined : 0}
      >
        <div className="work-track" key={active} ref={track}>
          {visibleProjects.map((item, index) => (
            <article
              className="work-card service-hover-card"
              key={item.id}
              data-project={item.id}
              tabIndex={-1}
              onPointerMove={followCardPointer}
              onPointerEnter={event => { if (event.pointerType === "mouse") requestPreview(item); }}
              onFocus={() => requestPreview(item)}
              data-scroll-preview={item.scrollPreview || undefined}
              style={{
                "--brand-accent": item.accent,
                "--work-scroll-duration": item.scrollDuration ? `${item.scrollDuration}s` : undefined,
              }}
            >
              <span className="expertise-sheen" aria-hidden="true" />
              <div className="work-frame">
                <div className="work-thumbnail" data-fit={item.imageFit}>
                  <CardImage nearby={index < end} item={item} cardsOnly={cardsOnly} requested={previews.includes(item.id)} />
                  {!cardsOnly && (
                    <>
                      <div className="work-image-shade" />
                      <div className="work-image-heading">
                        <h3>{item.brand}</h3>
                      </div>
                    </>
                  )}
                  {item.workUrl ? (
                    <a
                      className="work-view"
                      href={item.workUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View work: ${item.brand}`}
                    >
                      <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <button
                      className="work-view"
                      type="button"
                      onClick={() => preview(item)}
                      aria-label={`View work: ${item.brand}`}
                    >
                      <ArrowUpRight size={17} />
                    </button>
                  )}
                </div>
              </div>
              <div className="work-card-info">
                <p className="work-category">
                  <span className="work-index">{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                  {item.isConcept ? " \u00b7 Concept" : ""}
                </p>
                {cardsOnly ? (
                  <h2 className="work-brand">{item.brand}</h2>
                ) : (
                  <h3 className="work-project-title">{item.title}</h3>
                )}
                <p className="work-description">{item.description}</p>
                <div className="work-card-actions">
                  {item.liveUrl ? (
                    <a
                      className="work-explore"
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {cardsOnly ? "Visit website" : "Explore more"} <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="work-explore"
                      onClick={() => preview(item)}
                    >
                      {cardsOnly ? "View project" : "Explore more"} <ArrowUpRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {!cardsOnly && (
        <div className="work-load-more">
          <Link href={publicPath("/projects")} prefetch>
            Explore more <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      )}
      {!cardsOnly && (
        <div className="work-footer">
          <span aria-live="polite">Showing {visibleProjects.length} of {projects.length} projects</span>
          <a className="work-contact" href={publicPath("/contact")}>Your project could be next <ArrowUpRight size={18} /></a>
        </div>
      )}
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
              <div className="work-preview-image" data-scroll-preview={project.scrollPreview || undefined}>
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
