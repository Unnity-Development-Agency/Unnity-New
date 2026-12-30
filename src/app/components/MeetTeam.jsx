"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { founder, team } from "./team-data";
import "./meet-team.css";

gsap.registerPlugin(ScrollTrigger);

function portraitStyle({ x, top, zoom } = { x: 50, top: 0, zoom: 1 }) {
  // Aim for 12% headroom while keeping every edge inside the source image.
  const offset = (value) => Math.max(100 - zoom * 100, Math.min(0, value));
  return {
    objectPosition: "center top",
    transformOrigin: "top left",
    transform: `translate(${offset(50 - x * zoom)}%, ${offset(12 - top * zoom)}%) scale(${zoom})`,
  };
}

function Portrait({ person, tile }) {
  return (
    <figure className={tile === 0 ? "team-founder" : "team-member"}>
      <div className="team-face">
        {person.photo ? (
          <Image src={person.photo} width={360} height={360} alt=""
            style={portraitStyle(person.frame)} />
        ) : (
          <Image src="/team/portraits.png" width={1200} height={1200} alt=""
            className="team-sheet" style={{
              left: -(tile % 4) * 100 + "%",
              top: -Math.floor(tile / 4) * 100 + "%",
            }} />
        )}
      </div>
      <figcaption>
        <strong>{person.name}</strong>
        <span>{person.role}</span>
      </figcaption>
    </figure>
  );
}

export default function MeetTeam() {
  const section = useRef(null);

  useLayoutEffect(() => {
    const root = section.current;
    const stage = root.querySelector(".team-stage");
    const field = root.querySelector(".team-field");
    const center = field.querySelector(".team-founder");
    const people = field.querySelectorAll(".team-member");
    const media = gsap.matchMedia();

    media.add({
      animated: "(prefers-reduced-motion: no-preference) and (scripting: enabled) and (min-height: 601px)",
      narrow: "(max-width: 849px)",
    }, ({ conditions: { animated, narrow } }) => {
      if (!animated) return;
      // Leave room for the widest caption on each side and the full height
      // of the bottom row. These dimensions are independent of animation scale.
      let founderLift = 0;
      function measure() {
        const labels = Array.from(people, p => p.querySelector("figcaption"));
        const labelWidth = Math.max(...labels.map(c => c.offsetWidth));
        const labelHeight = Math.max(...labels.map(c => c.offsetHeight));
        const size = people[0].offsetWidth;
        const radiusX = Math.min((field.clientWidth - Math.max(labelWidth, size) - 32) / 2, 516);
        const radiusY = (field.clientHeight - size - labelHeight - 28) / 2;
        field.style.setProperty("--caption-space", labelHeight + "px");
        // On narrow screens use three portraits along each edge of the ring.
        if (field.clientWidth < 850) {
          founderLift = (field.clientHeight - center.offsetWidth - labelHeight) / 2 - 12;
          const x = field.clientWidth * 0.345;
          // Reserve more room below the first row for the longest role.
          const extra = Math.max(0, labelHeight - labels[0].offsetHeight);
          const y = radiusY / 2 - extra / 2;
          return [
            [-x, -y], [x, -y], [-x, radiusY / 2], [x, radiusY / 2],
            [-x, -radiusY], [x, -radiusY], [-x, 0], [x, 0],
            [0, -radiusY], [-x, radiusY], [0, radiusY], [x, radiusY],
          ];
        }
        const innerY = Math.max((size + labelHeight + 10) / 2, radiusY * 0.27);
        const pairs = [
          [radiusX, innerY],
          [radiusX * 0.68, innerY + (radiusY - innerY) * 0.58],
          [Math.max(radiusX * 0.35, (labelWidth + 8) / 2), radiusY],
        ];
        return pairs.flatMap(([x, y]) => [[-x, -y], [x, -y], [-x, y], [x, y]]);
      }
      let slots = measure();
      const reveal = gsap.timeline({ paused: true });
      // Start just below the intro and unfold downwards on phones.
      if (narrow) {
        reveal.fromTo(field, {
          y: () => -founderLift,
        }, { y: 0, duration: 1, ease: "power2.out" }, 0);
      }

      people.forEach((person, i) => {
        const wave = Math.floor(i / 4);
        const at = narrow ? 0 : wave;
        // Move the outside pairs sideways first, leaving a clear centre lane.
        reveal.fromTo(person, { x: 0, scale: narrow ? 0.1 : 0.48 }, {
          x: () => slots[i][0],
          scale: 1, duration: 1, ease: narrow || wave === 0 ? "power2.out" : "power2.inOut",
        }, at);
        reveal.fromTo(person, { opacity: 0 }, {
          opacity: 1, duration: narrow ? 0.44 : 1, ease: !narrow && wave === 0 ? "power2.out" : "power2.inOut",
        }, narrow ? 0.14 : at);
        reveal.fromTo(person, { y: 0 }, {
          y: () => slots[i][1],
          duration: 1, ease: !narrow && wave === 0 ? "power2.inOut" : "power2.out",
        }, at);
        reveal.fromTo(person.querySelector(".team-face"), {
          filter: "grayscale(1) brightness(0.42)",
        }, {
          filter: "grayscale(0) brightness(1)",
          duration: 1, ease: "power1.inOut",
        }, at);
        // Mobile captions share the figure's movement and opacity throughout.
        if (!narrow) {
          reveal.fromTo(person.querySelector("figcaption"), { opacity: 0 },
            { opacity: 1, duration: 0.25, ease: "power1.out" }, at + 0.75);
        }
      });

      // Earlier homepage sections change height after hydration. Read the
      // portrait's live viewport position instead of caching document offsets.
      const entryDepth = 300;
      let entryEdge = null;
      const cursor = { value: 0 };
      const glide = gsap.quickTo(cursor, "value", {
        duration: 0.16, ease: "power2.out",
        onUpdate: () => reveal.progress(cursor.value),
      });
      function reset() {
        glide.tween.pause();
        cursor.value = 0;
        reveal.progress(0);
      }
      function update(trigger) {
        const height = window.innerHeight;
        const bounds = root.getBoundingClientRect();
        if (narrow) {
          const start = height * 0.76 - field.offsetTop;
          const next = gsap.utils.clamp(0, 1, (start - bounds.top) / (start + height * 0.42));
          if (next !== cursor.value) glide(next, cursor.value);
          return;
        }
        const face = center.getBoundingClientRect();
        if (face.top >= height || face.bottom <= 0) {
          entryEdge = face.top >= height ? "bottom" : "top";
          if (cursor.value || glide.tween.isActive()) reset();
          return;
        }
        entryEdge ??= trigger.direction < 0 ? "top" : "bottom";
        const pinned = stage.getBoundingClientRect();
        // Once sticky, the face stops moving but the section keeps scrolling.
        const distance = entryEdge === "bottom"
          ? height - face.top + (pinned.top - bounds.top)
          : face.bottom + (bounds.bottom - pinned.bottom);
        if (distance <= entryDepth) {
          reset();
          return;
        }
        const travel = (bounds.height - pinned.height) * 0.76;
        const next = gsap.utils.clamp(0, 1, (distance - entryDepth) / travel);
        if (next !== cursor.value) glide(next, cursor.value);
      }
      ScrollTrigger.create({
        start: 0, end: "max",
        onRefreshInit() { slots = measure(); },
        onRefresh(trigger) {
          reveal.invalidate().progress(cursor.value);
          update(trigger);
        },
        onUpdate: update,
      });
      return () => field.style.removeProperty("--caption-space");
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={section} className="meet-team" aria-labelledby="team-heading">
      <div className="team-stage">
        <header className="team-intro">
          <h2 id="team-heading">Meet Our Team</h2>
          <p>Behind every launch is a team of strategists, creatives and developers working together to bring your brand to life.</p>
        </header>
        <div className="team-field">
          <Portrait person={founder} tile={0} />
          {team.map((person, i) => <Portrait key={i} person={person} tile={i + 1} />)}
        </div>
      </div>
    </section>
  );
}
