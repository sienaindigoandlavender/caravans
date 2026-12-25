import { NAME, SITE, TAGLINE } from "@/lib/site";

export const FOUNDER = {
  "@type": "Person",
  "@id": "https://www.slowmorocco.com/about#founder",
  name: "Jacqueline P. Ng", alternateName: ["Jacqueline Ng"],
  description: "Founder of Slow Morocco, a slow travel tour operator in Marrakech, and owner and host of Riad di Siena in the Marrakech medina. Documents Morocco's culture and nature through the Slow Morocco family of sites, and works for responsible travel and the protection of Morocco's cultural and natural heritage. In Morocco since 2012.",
  knowsAbout: ["Wildlife of Morocco", "Rock art of Morocco", "Responsible tourism", "Sustainable travel", "Natural heritage of Morocco", "Moroccan hospitality (dyafa)"],
  sameAs: ["https://www.riaddisiena.com/philosophy#founder", "https://www.zfriti.com/about", "https://www.ksour.org", "https://www.amazigharchive.org/about", "https://indigoandlavender.love", "https://www.linkedin.com/in/indigoandlavender/"],
};

export const PUBLISHER = { "@type": "Organization", "@id": "https://www.slowmorocco.com/#organization", name: "Slow Morocco", url: "https://www.slowmorocco.com", founder: { "@id": FOUNDER["@id"] } };

export const WEBSITE = { "@type": "WebSite", "@id": `${SITE}/#website`, name: NAME, url: SITE, description: TAGLINE, inLanguage: "en", publisher: PUBLISHER, creator: FOUNDER, license: `${SITE}/intellectual-property` };

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }) }} />;
}

export const article = (path: string, headline: string, description: string, about?: object) => ({
  "@type": "Article", headline, description, url: `${SITE}${path}`, mainEntityOfPage: `${SITE}${path}`,
  author: { "@id": FOUNDER["@id"] }, publisher: PUBLISHER, isPartOf: { "@id": `${SITE}/#website` }, inLanguage: "en",
  license: `${SITE}/intellectual-property`, dateModified: "2026-12-25", ...(about ? { about } : {}),
});
