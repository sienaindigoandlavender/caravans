import type { Metadata } from "next";
import Road from "@/components/site/Road";
import { Open, Sources, Tiles, Trip } from "@/components/site/Parts";
import { IBN, ORI, OUA, TAG, TIM } from "@/lib/road";
export const metadata: Metadata = { title: "The road from Sijilmassa to Timbuktu, day by day", description: "Follow the caravan road across the Sahara with your finger, from Sijilmassa to Taghaza, Oualata and Timbuktu, with Ibn Battuta, who left on 13 February 1352.", openGraph: { images: ["/p/og-road.jpg"] } };
export default function Page() {
  return (
    <>
      <Open img="road" alt="A line of footprints crossing one pale dune" title="The road" line="From Sijilmassa to Timbuktu, with a man who walked it in 1352 and wrote everything down." />
      <Road />
      <Trip />
      <Tiles of={["dromedary", "water", "guide", "salt"]} label="Life on the road" />
      <Sources of={[IBN, ORI, TAG, OUA, TIM]} />
    </>
  );
}
