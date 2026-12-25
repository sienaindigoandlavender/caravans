// The legal pages, linked from the last line of the footer. Nothing is duplicated without consent (slowmorocco.com/intellectual-property).
// Links inside a line are written [label](href). Every new picture, map or data source joins CREDITS.
export interface Doc { title: string; short: string; description: string; sections: { h: string; p: string[] }[] }
const CONTACT = "https://www.slowmorocco.com/contact";
export const LEGAL: Record<string, Doc> = {
  terms: { title: "Terms", short: "Terms", description: "The terms on which The Caravan Roads is offered: who publishes it, how it may be used, and the law that applies.", sections: [
    { h: "Who publishes this site", p: ["The Caravan Roads is a private project of [Slow Morocco](https://www.slowmorocco.com), in Marrakech. It does not speak for any public body."] },
    { h: "Your agreement", p: ["By using this site you accept these terms, together with the pages on [privacy](/privacy) and [intellectual property](/intellectual-property) and the [disclaimer](/disclaimer). If you do not accept them, please do not use the site."] },
    { h: "Using the site", p: ["It is open to read. The site sells nothing: journeys are sold on slowmorocco.com, under that site's own terms.", "Do not collect the content by automated means to republish it, do not train AI models on it, and do not disrupt the site."] },
    { h: "Translations and links", p: ["The English pages are the reference. French and Arabic are translated by Google and may contain mistakes. We link to other sites as sources and are not responsible for what they publish."] },
    { h: "Changes", p: ["Pages are corrected, added and removed. These terms may change too. The version on this page is the one that applies."] },
    { h: "Law", p: ["These terms are governed by the laws of Morocco. Any dispute goes to the courts of Marrakech."] },
  ] },
  privacy: { title: "Privacy", short: "Privacy", description: "What The Caravan Roads keeps about you, and the services its pages use.", sections: [
    { h: "What we keep", p: ["There is no account, no newsletter, no advertising and no visitor tracking on this site."] },
    { h: "Cookies", p: ["The site sets a cookie only if you choose French or Arabic: it remembers that choice. Coming back to English removes it."] },
    { h: "Services the pages use", p: ["Some things are loaded from other services, which receive your IP address as any website does: Mapbox and EOX for the maps, Wikimedia for photographs, and Google Translate if you choose another language. Vercel hosts the site and keeps technical records of visits for a short time. Their own terms apply to what they do."] },
    { h: "When you write to us", p: [`Contact takes you to the form on [slowmorocco.com](${CONTACT}). Your message is used to answer you. It is not sold. To have it deleted, write to us there.`] },
  ] },
  "intellectual-property": { title: "Intellectual property", short: "IP", description: "Nothing on The Caravan Roads may be duplicated without our consent. What you may do, how to ask, and the credits.", sections: [
    { h: "Ask first", p: ["© 2026 Slow Morocco. All rights reserved. The texts, the design and the pictures belong to Slow Morocco. None of it may be duplicated, republished, translated, adapted or used commercially without our written consent. That includes rewriting a page in other words and presenting it as new."] },
    { h: "What you may do", p: ["Read, print a page for yourself, and share a link. A short quotation is welcome when it names The Caravan Roads and links to the page it came from."] },
    { h: "Search engines and AI", p: ["Search and answer engines may read and quote these pages with the name and a link. Training AI models on them is not permitted."] },
    { h: "To ask for consent", p: [`[Write to us](${CONTACT}) with the page and how you would like to use it.`] },
    { h: "What belongs to others", p: ["The photographs and the maps listed below belong to their authors and keep their own licences. Our consent does not cover them, and our terms take nothing away from the rights those licences give you."] },
  ] },
  disclaimer: { title: "Disclaimer", short: "Disclaimer", description: "What The Caravan Roads is, how its pictures were made, and what to check before you go.", sections: [
    { h: "Check before you go", p: ["Each page was checked against the sources it names. The sites in Morocco are open country. For the places in Mauritania and Mali, read the advice of your own government first."] },
    { h: "The pictures", p: ["The pictures that open the pages, and the night at the foot of every page, are illustrations made with AI. The photographs below them are real, and each carries the name of its photographer."] },
    { h: "The maps", p: ["The maps are not made for navigation. The caravans left no road on the ground. The line joins the places Ibn Battuta names, and between them it is a guess. Nobody is certain where Tisarahla was, or the town of the king of Mali."] },
    { h: "If you notice a mistake", p: [`Please [write to us](${CONTACT}) with the name of the page and what should be corrected.`] },
    { h: "Responsibility", p: ["To the extent the law allows, Slow Morocco is not liable for loss, damage or injury that comes from using this site or from relying on what it says."] },
  ] },
};

export const CREDITS: { h: string; items: string[] }[] = [
  { h: "Maps and relief", items: [
    "Satellite ground: [Sentinel-2 cloudless by EOX IT Services GmbH](https://cloudless.eox.at) (contains modified Copernicus Sentinel data 2016 and 2017), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), colours adjusted.",
    "Terrain: [Mapbox](https://www.mapbox.com/about/maps/) and [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.",
    "Outline of the country: drawn from [Natural Earth](https://www.naturalearthdata.com), public domain."] },
  { h: "Photographs", items: ["The photographs come from [Wikimedia Commons](https://commons.wikimedia.org). The author and the licence are written under each one."] },
  { h: "Typefaces", items: ["Barlow Condensed, Jost and Noto Naskh Arabic, all under the [SIL Open Font License](https://openfontlicense.org)."] },
];
