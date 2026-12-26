"use client";

import { publicPath } from "@/lib/routes";
import { useEffect, useRef, useState } from "react";

const MIME = { mp4: "video/mp4", m4v: "video/mp4", webm: "video/webm", mov: "video/quicktime", ogv: "video/ogg" };

export default function FilmPlayer({ film, className = "" }) {
  const player = useRef(null);
  const [failed, setFailed] = useState(false);
  const sources = film.src ? [].concat(film.src) : [];

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      // Future records without a poster can still show their first video frame.
      if (entry.isIntersecting && !film.poster && video.preload === "none") video.preload = "metadata";
    }, { threshold: 0.05 });
    observer.observe(video);
    const pauseWhenHidden = () => { if (document.hidden) video.pause(); };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, [film.poster]);

  return (
    <div className={`ai-film-player ${className}`}>
      {!failed && sources.length > 0 ? (
        <video
          ref={player}
          aria-label={film.title}
          poster={film.poster}
          preload="none"
          controls
          playsInline
          onPlay={event => {
            event.currentTarget.closest(".ai-video-page")?.querySelectorAll("video").forEach(video => {
              if (video !== event.currentTarget) video.pause();
            });
          }}
          onError={() => setFailed(true)}
        >
          {sources.map((src, index) => <source key={src} src={film.poster ? src : `${src}#t=0.1`} type={MIME[src.split("?")[0].split(".").pop().toLowerCase()]} onError={() => { if (index === sources.length - 1) setFailed(true); }} />)}
          Your browser does not support this video.
        </video>
      ) : (
        <div className="ai-film-error"><p>This film is unavailable right now.</p><a href={publicPath("/contact")}>Ask us about this film</a></div>
      )}
    </div>
  );
}
