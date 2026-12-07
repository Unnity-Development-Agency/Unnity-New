"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Hand } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "./services-data";
import ServiceArtwork from "./ServiceArtwork";
import SectionHeading from "../SectionHeading";
gsap.registerPlugin(ScrollTrigger);
const tones = ["#ffffff", "#eee7f6", "#d3c1e7", "#80639f", "#2a1650"];
export default function Services() {
  const root = useRef(null);
  const scroll = useRef(null);
  const [swipeHint, setSwipeHint] = useState(false);
  useLayoutEffect(() => {
    const host = root.current;
    const panels = [...host.querySelectorAll(".service-panel")];
    const links = [...host.querySelectorAll(".services-index a")];
    const stage = host.querySelector(".services-stage");
    const runway = host.querySelector(".services-runway");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          entry.target.dataset.visible = String(entry.isIntersecting);
        }),
      { threshold: 0.12 },
    );
    panels.forEach((panel) => observer.observe(panel));
    const media = gsap.matchMedia();
    media.add("(max-width: 650px)", () => {
      const track = host.querySelector(".service-panels");
      const nav = host.querySelector(".services-index");
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );
      let active = -1;
      let shown = false;
      let timer;
      const select = () => {
        const viewport = track.getBoundingClientRect();
        const index = panels.reduce(
          (best, panel, i) => {
            const rect = panel.getBoundingClientRect();
            const visible = Math.max(
              0,
              Math.min(rect.right, viewport.right) -
                Math.max(rect.left, viewport.left),
            );
            return visible > best.visible ? { index: i, visible } : best;
          },
          { index: 0, visible: -1 },
        ).index;
        if (index !== active) {
          active = index;
          const panelId = panels[index].id;
          links.forEach((link) => {
            const selected = link.getAttribute("href") === `#${panelId}`;
            if (selected) link.setAttribute("aria-current", "step");
            else link.removeAttribute("aria-current");
            link.style.setProperty("--fill", selected ? 1 : 0);
          });
          const selected = links[index].getBoundingClientRect();
          const bounds = nav.getBoundingClientRect();
          nav.scrollTo({
            left:
              nav.scrollLeft +
              selected.left -
              bounds.left -
              (bounds.width - selected.width) / 2,
            behavior: reducedMotion.matches ? "instant" : "smooth",
          });
        }
        if (track.scrollLeft > 8) {
          shown = true;
          setSwipeHint(false);
          clearTimeout(timer);
        }
      };
      const hintObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || shown) return;
          shown = true;
          setSwipeHint(true);
          timer = setTimeout(() => setSwipeHint(false), 6200);
        },
        { threshold: 0.3 },
      );
      hintObserver.observe(track);
      track.addEventListener("scroll", select, { passive: true });
      const resizeObserver = new ResizeObserver(select);
      resizeObserver.observe(track);
      select();
      return () => {
        clearTimeout(timer);
        hintObserver.disconnect();
        track.removeEventListener("scroll", select);
        resizeObserver.disconnect();
        setSwipeHint(false);
        links.forEach((link) => {
          link.removeAttribute("aria-current");
          link.style.removeProperty("--fill");
        });
      };
    });
    media.add(
      "(min-width: 1001px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
      () => {
        host.classList.add("services-sequential");
        gsap.set(panels.slice(1), { autoAlpha: 0 });
        let active = -1;
        const select = (index) => {
          if (active === index) return;
          active = index;
          panels.forEach((panel, i) => {
            panel.inert = i !== index;
            panel.dataset.active = String(i === index);
          });
          links.forEach((link, i) => {
            if (i === index) link.setAttribute("aria-current", "step");
            else link.removeAttribute("aria-current");
          });
        };
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: () =>
              runway.getBoundingClientRect().top +
              window.scrollY -
              Number(gsap.getProperty(host.closest(".services-plane"), "y")) -
              100,
            end: "+=750",
            scrub: true,
            invalidateOnRefresh: true,
            onToggle: (self) =>
              stage.classList.toggle("is-pinned", self.isActive),
            onUpdate: (self) => {
              select(
                Math.min(
                  panels.length - 1,
                  Math.floor(self.progress * panels.length + 0.15),
                ),
              );
              links.forEach((link, i) =>
                link.style.setProperty(
                  "--fill",
                  Math.min(1, Math.max(0, self.progress * 5 - i)),
                ),
              );
            },
          },
        });
        timeline.to({}, { duration: 5 });
        for (let i = 1; i < panels.length; i++) {
          timeline
            .to(panels[i - 1], { autoAlpha: 0, duration: 0.3 }, i - 0.3)
            .to(panels[i], { autoAlpha: 1, duration: 0.3 }, i - 0.3)
            .to(
              stage,
              {
                backgroundColor: tones[i],
                color: i >= 3 ? "#fbf7ff" : "#251438",
                "--detail": i >= 3 ? "#e5d9ee" : "#685279",
                "--service-title": i >= 3 ? "#ffffff" : "#252527",
                duration: 0.45,
              },
              i - 0.45,
            );
        }
        scroll.current = timeline.scrollTrigger;
        select(
          Math.min(
            panels.length - 1,
            Math.floor(timeline.scrollTrigger.progress * panels.length + 0.15),
          ),
        );
        return () => {
          scroll.current = null;
          stage.classList.remove("is-pinned");
          host.classList.remove("services-sequential");
          panels.forEach((panel) => {
            panel.inert = false;
            delete panel.dataset.active;
          });
          links.forEach((link) => {
            link.removeAttribute("aria-current");
            link.style.removeProperty("--fill");
          });
        };
      },
    );
    return () => {
      observer.disconnect();
      media.revert();
    };
  }, []);
  const navigate = (event, index) => {
    if (window.matchMedia("(max-width: 650px)").matches) {
      event.preventDefault();
      const track = root.current.querySelector(".service-panels");
      const panel = track.querySelectorAll(".service-panel")[index];
      track.scrollTo({
        left:
          track.scrollLeft +
          panel.getBoundingClientRect().left -
          track.getBoundingClientRect().left,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
      setSwipeHint(false);
      return;
    }
    if (!scroll.current) return;
    event.preventDefault();
    const trigger = scroll.current;
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * ((index + 0.45) / 5),
      behavior: "instant",
    });
    ScrollTrigger.update();
  };
  return (
    <section
      className="services"
      id="services"
      ref={root}
      aria-labelledby="services-heading"
    >
      <div className="services-heading-row">
        <SectionHeading
          id="services-heading"
          eyebrow="A clearer route to growth"
          title="Everything your brand needs"
          accent="to grow online."
        >
          From the first click to the final conversion, our team connects every
          part of your digital growth.
        </SectionHeading>
      </div>
      <div className="services-runway">
        <div className="services-stage">
          <nav
            className="services-index"
            aria-label="Explore our five services"
          >
            {services.map((service, i) => (
              <a
                key={service.id}
                href={`#service-${service.id}`}
                onClick={(event) => navigate(event, i)}
              >
                <span className="index-number">0{i + 1}</span>
                <span className="index-label">{service.short}</span>
                <i className="index-liquid" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="service-carousel">
            <div
              className="services-swipe-hint"
              data-visible={swipeHint}
              aria-hidden="true"
            >
              <span className="services-swipe-gesture">
                <span className="services-swipe-trail" />
                <Hand size={23} strokeWidth={1.5} />
              </span>
              <span>Swipe to explore</span>
            </div>
            <div
              className="service-panels"
              tabIndex={0}
              role="region"
              aria-label="Our services. On mobile, swipe left or right to explore."
            >
              {services.map((service, i) => (
                <article
                  className="service-panel"
                  id={`service-${service.id}`}
                  data-service={i}
                  key={service.id}
                  style={{ "--panel-tone": tones[i] }}
                  aria-labelledby={`title-${service.id}`}
                >
                  <div className="service-copy">
                    <p className="service-chapter">
                      <span>0{i + 1}</span> / 05
                    </p>
                    <h3 id={`title-${service.id}`} tabIndex={-1}>
                      {service.title}
                    </h3>
                    <p className="service-lead">{service.line}</p>
                    <p className="service-description">{service.description}</p>
                    <ul className="service-capabilities">
                      {service.capabilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a
                      className="service-contact"
                      href="https://calendly.com/sayam-unnity/30min"
                    >
                      Let’s talk about your project <ArrowUpRight size={17} />
                    </a>
                  </div>
                  <figure
                    className={`service-visual service-visual-${service.id}`}
                  >
                    <ServiceArtwork id={service.id} />
                    <figcaption>
                      <span>{service.visual}</span>
                      <span>Animated concept</span>
                    </figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
