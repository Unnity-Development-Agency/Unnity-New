import { NextResponse } from "next/server";
import { countryBySlug, cityPath } from "./app/components/services/locations";

import { preferenceCookie, parsePreference, preferredPath, serviceRoute } from "./app/components/services/preferences";

export function proxy(request) {
  const url = request.nextUrl.clone();
  if (url.pathname === "/Services" || url.pathname.startsWith("/Services/")) {
    url.pathname = "/services" + url.pathname.slice("/Services".length);
    return NextResponse.redirect(url, 308);
  }
  if (url.pathname === "/services" || url.pathname.startsWith("/services/")) {
    const country = countryBySlug(url.searchParams.get("country"));
    if (country) {
      const city = country.cities.includes(url.searchParams.get("city")) ? url.searchParams.get("city") : country.cities[0];
      const parts = url.pathname.split("/").filter(Boolean);
      const slug = parts.length > 1 ? parts.at(-1) : "";
      url.pathname = cityPath(city, countryBySlug(slug) ? "" : slug, country.slug);
      url.searchParams.delete("country");
      url.searchParams.delete("city");
      return NextResponse.redirect(url, 308);
    }
    const preference = parsePreference(request.cookies.get(preferenceCookie)?.value);
    const route = serviceRoute(url.pathname);
    if (preference && route.generic && preference.city !== "Delhi") {
      url.pathname = preferredPath(preference, route.slug);
      const response = NextResponse.redirect(url, 307);
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    }
    if (countryBySlug(url.pathname.split("/")[2])) return NextResponse.next();
    url.pathname = "/Services" + url.pathname.slice("/services".length);
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/Services/:path*", "/services/:path*"] };
