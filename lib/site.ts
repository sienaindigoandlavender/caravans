export const NAME = "The Caravan Roads";
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://caravans.slowmorocco.com";
export const TITLE = "The Caravan Roads: from Sijilmassa to Timbuktu, salt, gold and the Sahara";
export const TAGLINE = "The old roads across the Sahara, from Sijilmassa in Morocco to Timbuktu: eight stops, the salt, the gold, the dromedaries and the books, and the road itself, day by day, with Ibn Battuta.";
export const CONTACT = "https://www.slowmorocco.com/contact";
export const BASE = "/place", OG = "/p/og-home.jpg";
export const NAV = [{ href: "/the-road", label: "The road" }, { href: "/the-stops", label: "The stops" }, { href: "/life-on-the-road", label: "Life on the road" }];
/** False hides the site from search engines: read by app/layout.tsx and app/robots.ts. */
export const OPEN = true;
export const MORE: [string, string][] = [["https://parks.slowmorocco.com", "The national parks"], ["https://birds.slowmorocco.com", "The birds"], ["https://wildlife.slowmorocco.com", "The animals"], ["https://plants.slowmorocco.com", "The plants"], ["https://skies.slowmorocco.com", "The night sky"], ["https://sea.slowmorocco.com", "The sea"], ["https://rockart.slowmorocco.com", "The rock art"], ["https://fossils.slowmorocco.com", "The fossils"], ["https://andalus.slowmorocco.com", "Al-Andalus"], ["https://romans.slowmorocco.com", "Roman Africa"], ["https://vineyards.slowmorocco.com", "The vineyards"], ["https://breeds.slowmorocco.com", "The native breeds"], ["https://architecture.slowmorocco.com", "The architecture"], [CONTACT, "Contact"]];
export const OTHER = ["/the-road", "/the-stops", "/life-on-the-road"];
/** The first sentence of the footer, in the wording Jacqueline gave Parks Morocco. */
export const SAY = "The Caravan Roads is a digital archive of the old roads between Morocco and Timbuktu, and of the people who walked them.";
export const NIGHT = "Dromedaries asleep beside a small fire, under the stars";
