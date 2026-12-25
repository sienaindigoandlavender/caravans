import Link from "next/link";
import Land from "@/components/site/Land";
import { Open, Tiles, Trip } from "@/components/site/Parts";
import { BASE, NAME } from "@/lib/site";
import { find, small, STOPS } from "@/lib/road";

const Half = ({ slug, href, img, name, line, to, all }: { slug?: string; href?: string; img?: string; name?: string; line?: string; to: string; all: string }) => { const i = slug ? find(slug) : null; return <section className="half"><Link href={href || `${BASE}/${slug}`}><img src={img || small(slug!)} alt="" width={960} height={1200} loading="lazy" /></Link><div><h2>{name || i!.name}</h2><p>{line || i!.line}</p><Link className="to" href={to}>{all}</Link></div></section>; };
export default function Home() {
  return (
    <>
      <Open img="home" alt="A string of loaded dromedaries walking along one low dune" title={NAME} line="Salt went south, gold came north, and it took two months." />
      <Tiles of={["sijilmassa", "salt", "taghaza", "dromedary"]} label="Four to begin with" />
      <Half href="/the-road" img="/p/p-road.webp" name="Follow the road" line="Put your finger on Sijilmassa and go south. The first tree is a long way off." to="/the-road" all="Set off" />
      <Land whole far spots={STOPS.map((i) => ({ name: i.name, at: i.at!, href: `${BASE}/${i.slug}` }))} all="The stops" />
      <Half slug="timbuktu" to="/the-stops" all="The stops" />
      <Half slug="indigo" to="/life-on-the-road" all="Life on the road" />
      <Trip />
    </>
  );
}
