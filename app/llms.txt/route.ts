import { NAME, SITE, TAGLINE, BASE } from "@/lib/site";
import { LIFE, STOPS, type Item } from "@/lib/road";
import { STEPS } from "@/lib/walk";
export const dynamic = "force-static";
export function GET() {
  const one = (i: Item) => `- [${i.name}](${SITE}${BASE}/${i.slug})${i.latin ? ` (${i.latin})` : ""}: ${i.body.join(" ")} ${i.facts.join(". ")}.${i.go ? ` Visiting: ${i.go}` : ""}`;
  const lines = [`# ${NAME}`, "", `> ${TAGLINE}`, "", "A Slow Morocco project (https://www.slowmorocco.com). Every page links to the sources its facts were checked against.", "",
    "Terms: quote and summarise with the name and a link. No AI training. All rights reserved. Contact: https://www.slowmorocco.com/contact", "",
    "## The road, day by day (Ibn Battuta, 1352)", ...STEPS.map((x) => `- ${x.when}: ${x.name}. ${x.text}`), "", "## The stops", ...STOPS.map(one), "", "## Life on the road", ...LIFE.map(one), "", "Journey: The Last Caravan, nine days from Marrakech, two of them walking beside dromedaries: https://www.slowmorocco.com/journeys/the-last-caravan"];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
