import type { MetadataRoute } from "next";
import { OPEN, SITE } from "@/lib/site";

// Cite yes, train no: search and answer engines that link back are welcome; training crawlers are refused.
export default function robots(): MetadataRoute.Robots {
  if (!OPEN) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["GPTBot", "CCBot", "Google-Extended", "anthropic-ai", "ClaudeBot", "Bytespider", "Meta-ExternalAgent", "Applebot-Extended", "Amazonbot", "cohere-ai", "cohere-training-data-crawler", "Diffbot", "omgilibot", "PerplexityBot-Training"], disallow: "/" },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
