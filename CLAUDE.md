# The Caravan Roads (repo caravans), notes for Claude

Address: https://caravans.slowmorocco.com. The vercel.app address redirects.
Jacqueline, 25 Dec 2026: "Let's do The caravan roads. Salt, gold, Sijilmassa, Timbuktu, and a beautiful map to follow with your finger. Journey: The Last Caravan."

## The quiet edition (Jacqueline, 25 Dec 2026: "I am adamant about the cereal mag restraint and elegance")
The same design as Islamic Architecture, Al-Andalus, the Romans, Dark Skies, the Sea, Rock Art, Fossils, Native Breeds and the Vineyards: change shared pieces (`components/site/`, `app/globals.css`) on all of them.
- White paper, one colour (the blue of an indigo turban, #1f2f66; the variable is still called `--green`), small wide-spaced titles, one thing at a time and a great deal of air.
- Everything is in `lib/road.ts`: eight stops and eight things of the life of the road. A fact needs its source in `src`. Rows are always full.
- `/the-road` (`components/site/Road.tsx`, `lib/walk.ts`): the circle is pulled along the line with a finger, the arrows or the keyboard, and the desert passes under it. It moves only when the reader moves it. The days are Ibn Battuta's own (left 13 February 1352; Taghaza day 25, ten days there; Tisarahla day 45, three days; Oualata day 59). Between the names the line is a guess, and the Disclaimer says so. No border on this map, only the road. If the map cannot load, the whole road is drawn beside the words.
- Say dromedary, never camel. Loads and sacks, never a riding saddle, side-on.
- The people who were enslaved are named plainly on the page of Taghaza. No sermon, nobody blamed, never left out.
- Ahmad Baba's years in Marrakech are told in one neutral sentence. No conquest, no politics.
- The pictures that open the pages are made in her Higgsfield (small thing, low, under a huge plain sky); said once, in the Disclaimer. Sizes in `scripts/build.py`. Photographs from Commons in `lib/photos.json`.
- The ground is Sentinel-2 cloudless; never Mapbox satellite (her token answers 429). `far` on Land shows the desert down to the Niger.
- One journey, no price: The Last Caravan, on a band of the site's own colour (`.trip`).
- The footer is the house template.

## House rules
Text never light grey; square corners (true circles only); no visible scrollbars; no em dashes; no AI tells; no underlined links; photos can't be saved; cite yes, train no; never criticise Morocco or a neighbour, no blame, no campaign; never "Western Sahara": the Moroccan Sahara; no religion, no spiritual words; never mention the foundation or ask for money. No About page; Contact opens slowmorocco.com/contact. Her name: Jacqueline P. Ng.
Before any change: list what else reads it, write it in `CHANGELOG.md` and in the Oud note "Changelog (never delete)".

- The cultural sites (Jacqueline, 25 Dec 2026: "we built it into the footer across all website and we also place a banner on riaddisiena.com and slowmorocco.com - just above the footer"): the footer of every site lists the twenty cultural sites by subject, from `lib/sisters.ts`, the same file everywhere (master copy: sllow-morocco-1/lib/sisters.ts). A new cultural site joins the master, then every copy. The worlds (films and stories without a footer) are not in it. Spice Hanout stands alone and never carries it; Indigo & Lavender does not either (Mediterranean, not Morocco).
- The other cultural sites are linked in the footer only, never in the menu (Jacqueline, 26 Dec 2026). `MORE` in `lib/site.ts` holds this site's own pages and Contact.

- The cultural sites in the footer wait behind a floating pen-drawn plus (Jacqueline, 31 Dec 2026: "so that we don't see them"): `details.plus`, styles at the end of `app/globals.css`, the same on every site. The links stay in the page.
- Her name (Jacqueline, 31 Dec 2026: "the P thing is performative", "just put Jacqueline everywhere"; replaces every older note on "Jacqueline P. Ng"): on a page she is "Jacqueline", never the P, and never in a footer. "Jacqueline Ng" stays only where a machine or the law reads it (schema, metadata, llms, copyright lines).
