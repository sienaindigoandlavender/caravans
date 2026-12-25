/** The cultural sites of the house, the same list on every site. Master copy: sllow-morocco-1/lib/sisters.ts.
 *  A new cultural site joins here, then in every copy. Grouped: people and words, what was built, the land. */
export type Sister = { key: string; url: string; en: string; fr: string };
export const SISTERS: Sister[] = [
  { key: "amazigh", url: "https://www.amazigharchive.org", en: "The Amazigh world", fr: "Le monde amazigh" },
  { key: "tamazight", url: "https://www.amazigh.online", en: "Tamazight", fr: "Le tamazight" },
  { key: "darija", url: "https://darija.io", en: "Darija", fr: "La darija" },
  { key: "cities", url: "https://derb.slowmorocco.com", en: "Cities", fr: "Les villes" },
  { key: "photographs", url: "https://www.tsawer.org", en: "Photographs", fr: "Les photographies" },
  { key: "ksour", url: "https://www.ksour.org", en: "Kasbahs and ksour", fr: "Kasbahs et ksour" },
  { key: "architecture", url: "https://architecture.slowmorocco.com", en: "Islamic architecture", fr: "L’architecture islamique" },
  { key: "andalus", url: "https://andalus.slowmorocco.com", en: "Al-Andalus", fr: "Al-Andalus" },
  { key: "caravans", url: "https://caravans.slowmorocco.com", en: "The caravan roads", fr: "Les routes caravanières" },
  { key: "romans", url: "https://romans.slowmorocco.com", en: "Roman Africa", fr: "L’Afrique romaine" },
  { key: "rockart", url: "https://rockart.slowmorocco.com", en: "Rock art", fr: "L’art rupestre" },
  { key: "fossils", url: "https://fossils.slowmorocco.com", en: "Fossils", fr: "Les fossiles" },
  { key: "parks", url: "https://parks.slowmorocco.com", en: "National parks", fr: "Les parcs nationaux" },
  { key: "birds", url: "https://birds.slowmorocco.com", en: "Birds", fr: "Les oiseaux" },
  { key: "wildlife", url: "https://wildlife.slowmorocco.com", en: "Wildlife", fr: "Les animaux sauvages" },
  { key: "plants", url: "https://plants.slowmorocco.com", en: "Plants", fr: "Les plantes" },
  { key: "sea", url: "https://sea.slowmorocco.com", en: "The sea", fr: "La mer" },
  { key: "skies", url: "https://skies.slowmorocco.com", en: "Dark skies", fr: "Le ciel étoilé" },
  { key: "breeds", url: "https://breeds.slowmorocco.com", en: "Native breeds", fr: "Les races du pays" },
  { key: "vineyards", url: "https://vineyards.slowmorocco.com", en: "Vineyards", fr: "Les vignes" },
];
