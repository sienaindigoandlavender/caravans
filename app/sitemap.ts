import type { MetadataRoute } from "next";
import { SITE, BASE, OTHER } from "@/lib/site";
import { LEGAL } from "@/lib/legal";
import { ITEMS } from "@/lib/road";
export default function sitemap(): MetadataRoute.Sitemap { return ["", ...OTHER, ...ITEMS.map((b) => `${BASE}/${b.slug}`), ...Object.keys(LEGAL).map((k) => `/${k}`)].map((p) => ({ url: `${SITE}${p}` })); }
