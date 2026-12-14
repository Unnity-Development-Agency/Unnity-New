import FilmPlayer from "./FilmPlayer";
import HoverCard from "../HoverCard";
import { FILMS } from "./films";
import "./work-videos.css";

export default function WorkVideos() {
  return (
    <section className="ai-work-section" id="ai-films" aria-labelledby="work-videos-heading">
      <div className="ai-video-container">
        <header className="ai-section-heading">
          <h2 id="work-videos-heading">AI films you can judge for yourself</h2>
          <p>Brand stories and product films, from the first script to the final edit.</p>
        </header>
        <div className="ai-films-grid" role="region" aria-label="Film gallery, scroll horizontally on mobile" tabIndex={0}>
          {FILMS.map((film, index) => (
            <HoverCard className="wk-card" key={film.id} tone={["lilac", "rose", "sage", "blue"][index % 4]}>
              <FilmPlayer film={film} />
              <h3>{film.title}</h3>
              {film.badge && <span className="wk-badge">{film.badge}</span>}
              {film.description && <p className="wk-description">{film.description}</p>}
            </HoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
