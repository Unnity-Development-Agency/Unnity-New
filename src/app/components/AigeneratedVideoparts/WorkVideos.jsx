import FilmPlayer from "./FilmPlayer";
import HoverCard from "../HoverCard";
import { FILMS } from "./films";
import "./work-videos.css";

import filmText from "./film-text.json";

export default function WorkVideos({ copy = {} }) {
  return (
    <section className="ai-work-section" id="ai-films" aria-labelledby="work-videos-heading">
      <div className="ai-video-container">
        <header className="ai-section-heading">
          <h2 id="work-videos-heading">{copy.gallery0Title || filmText.gallery.gallery0Title}</h2>
          <p>{copy.gallery1Text || filmText.gallery.gallery1Text}</p>
        </header>
        <div className="ai-films-grid" role="region" aria-label="Film gallery, scroll horizontally on mobile" tabIndex={0}>
          {FILMS.map((film, index) => (
            <HoverCard className="wk-card" key={film.id} tone={["lilac", "rose", "sage", "blue"][index % 4]}>
              <FilmPlayer film={film} />
              <h3>{copy["film"+index+"Title"] || film.title}</h3>
              {film.badge && <span className="wk-badge">{film.badge}</span>}
              {film.description && <p className="wk-description">{copy["film"+index+"Text"] || film.description}</p>}
            </HoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
