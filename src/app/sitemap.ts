import type { MetadataRoute } from "next";
import { getGames } from "@/lib/games";
import { SITE_URL } from "@/lib/site";
import { LOCALES } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...getGames().map((g) => `/games/${g.slug}`)];
  return LOCALES.flatMap((l) => paths.map((p) => ({ url: `${SITE_URL}/${l}${p}` })));
}
