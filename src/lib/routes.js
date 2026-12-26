import original from "../app/components/services/countries.json";
import data from "./published.json";
import { routeMap } from "./paths.mjs";

export const { publicPath, internal } = routeMap(data.routes, [...original.map(m => m.slug), ...Object.keys(data.markets)]);
