import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Land from "@/components/site/Land";
import Gallery from "@/components/site/Gallery";
import { Open, Sources, Tiles, Trip } from "@/components/site/Parts";
import { find, ITEMS } from "@/lib/road";
import { BASE } from "@/lib/site";
import { JsonLd, article } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => ITEMS.map(({ slug }) => ({ slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params, i = find(slug); if (!i) return {};
  const og = `/p/og-${slug}.jpg`;
  return { title: i.seo, description: `${i.line} ${i.body[0]}`.slice(0, 157).replace(/\s\S*$/, "") + "…", openGraph: { title: i.seo, description: i.line, images: [og] } };
}
export default async function One({ params }: P) {
  const { slug } = await params, i = find(slug); if (!i) notFound();
  const kin = ITEMS.filter((x) => x.kind === i.kind).map((x) => x.slug), at = kin.indexOf(slug), next = [1, 2, 3, 4].map((n) => kin[(at + n) % kin.length]);
  return (
    <>
      <JsonLd data={article(`${BASE}/${slug}`, i.seo, i.line, { "@type": i.kind === "life" ? "Thing" : "Place", name: i.name, ...(i.latin ? { alternateName: i.latin } : {}), ...(i.at ? { geo: { "@type": "GeoCoordinates", latitude: i.at[1], longitude: i.at[0] } } : {}) })} />
      <Open img={slug} alt={i.alt} title={i.name} latin={i.latin} line={i.line} />
      <article className="text"><div>
        {i.body.map((t) => <p key={t}>{t}</p>)}
        <ul className="facts">{i.facts.map((x) => <li key={x}>{x}.</li>)}</ul>
        {i.go && <section className="go"><h2>If you go</h2><p>{i.go}</p></section>}
      </div></article>
      {i.photos.length > 0 && <Gallery shots={i.photos} />}
      {i.at && <Land far={i.at[1] < 27} spots={[{ name: i.name, at: i.at, zoom: i.zoom }]} />}
      <Trip />
      <Tiles of={next} label="Others" />
      <Sources of={i.src} />
    </>
  );
}
