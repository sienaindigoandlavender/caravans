import type { Metadata } from "next";
import { Trip, Uneven } from "@/components/site/Parts";
import { LIFE } from "@/lib/road";
export const metadata: Metadata = { title: "Life on the caravan roads: salt, gold, water, indigo and books", description: "What the caravans of the Sahara carried and how they lived: salt, gold, the dromedary, the guide, water, indigo, dates and books." };
export default function Life() {
  return (
    <>
      <header className="head"><h1>Life on the road</h1><p>What they carried, what they ate, and who knew the way.</p></header>
      <Uneven of={LIFE} />
      <Trip />
    </>
  );
}
