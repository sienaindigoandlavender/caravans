import type { Metadata } from "next";
import Land from "@/components/site/Land";
import { Trip, Uneven } from "@/components/site/Parts";
import { STOPS } from "@/lib/road";
import { BASE } from "@/lib/site";
export const metadata: Metadata = { title: "Eight stops of the Sahara caravans, from Sijilmassa to Timbuktu", description: "Sijilmassa, the Draa, Tamdult and Guelmim in Morocco, then Taghaza, Oualata, Awdaghust and Timbuktu: the towns that lived on the caravan roads." };
export default function Stops() {
  return (
    <>
      <header className="head"><h1>The stops</h1><p>Four in Morocco, where the caravans loaded, and four on the way and at the other end.</p></header>
      <Uneven of={STOPS} />
      <Land whole far spots={STOPS.map((i) => ({ name: i.name, at: i.at!, href: `${BASE}/${i.slug}` }))} all="The stops" />
      <Trip />
    </>
  );
}
