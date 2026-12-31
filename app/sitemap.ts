import type { MetadataRoute } from "next";
import { getCars } from "@/lib/engine/evaluate";

/* With a trailing slash, as the pages are actually served: /berater redirects
   to /berater/, and a sitemap should not list redirects. No lastModified, it
   would change on every build without the page having changed. */
export const dynamic = "force-static";

const BASE = "https://stromstrecke.de";

export default function sitemap(): MetadataRoute.Sitemap {
  /* Car pages carry the date of their own entry: it moves only when that data does. */
  const carPages = getCars().flatMap((car) => [
    { path: `/auto/${car.id}/`, lastModified: car.asOf },
    { path: `/auto/${car.id}/rechner/`, lastModified: car.asOf },
  ]);
  const page = (path: string) => ({ path });
  return [
    ...["/", "/berater/", "/auto/", "/tempo/", "/winter/", "/diesel/"].map(page),
    ...carPages,
    ...["/geld/", "/impressum/", "/datenschutz/"].map(page),
  ].map(({ path, ...rest }) => ({ url: `${BASE}${path}`, ...rest }));
}
