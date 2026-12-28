import InteractiveEarth from "./InteractiveEarth";
import { cameras } from "./globe.mjs";
// Approximate city centres from GeoNames via cities.json (CC BY 4.0,
// https://www.geonames.org/), supplemented with local area coordinates.
import centres from "./city-centres.json";
import "./service-earth.css";

import india from "./earth/service-earth-india.webp";
import singapore from "./earth/service-earth-singapore.webp";
import australia from "./earth/service-earth-australia.webp";
import usa from "./earth/service-earth-united-states.webp";
import uk from "./earth/service-earth-united-kingdom.webp";
import uae from "./earth/service-earth-united-arab-emirates.webp";

const views = {
  india, singapore, australia,
  "united-states": usa,
  "united-kingdom": uk,
  "united-arab-emirates": uae,
};

export default function ServiceEarth({ logos, country = "india", city = "Delhi" }) {
  const region = Object.hasOwn(cameras, country) ? country : "india";
  const point = centres[country]?.[city];
  return <InteractiveEarth logos={logos} key={region + city} view={views[region]} camera={cameras[region]}
    city={city} point={Array.isArray(point) ? point : null} />;
}
