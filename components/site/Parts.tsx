import Link from "next/link";
import { CONTACT, NIGHT, SAY, BASE } from "@/lib/site";
import { find, small, type Item } from "@/lib/road";
import { SISTERS } from "@/lib/sisters";

export const Arrow = () => <svg width="46" height="18" viewBox="0 0 46 18" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 9h45M37 1l8 8-8 8" /></svg>;
/** One picture the size of the screen, behind the bar, with a small title in the sky. The words are ink over a pale sky, white under water. */
export function Open({ img, alt, title, line, latin, white }: { img: string; alt: string; title: string; line: string; latin?: string; white?: boolean }) {
  return <section className={white ? "open white" : "open"} data-hero={white ? "white" : "ink"}><picture><source media="(max-aspect-ratio:1/1)" srcSet={`/p/t-${img}.webp`} /><img src={`/p/w-${img}.webp`} alt={alt} fetchPriority="high" /></picture><div><h1>{title}</h1>{latin && <p className="latin notranslate" translate="no">{latin}</p>}<p>{line}</p></div></section>;
}
/** Four in a row, small, with air round them. */
export function Tiles({ of, label }: { of: string[]; label: string }) {
  return <nav className="tiles" aria-label={label}><ul>{of.map((s) => { const i = find(s); return <li key={s}><Link href={`${BASE}/${s}`}><img src={small(s)} alt="" width={960} height={1200} loading="lazy" referrerPolicy="no-referrer" /><b>{i.name}</b></Link></li>; })}</ul></nav>;
}
/** Eight pages of one kind, never in a straight row. */
export function Uneven({ of }: { of: Item[] }) {
  return <ul className="uneven">{of.map((p) => <li key={p.slug}><Link href={`${BASE}/${p.slug}`}><img src={small(p.slug)} alt="" width={960} height={1200} loading="lazy" referrerPolicy="no-referrer" /><b>{p.name}</b><span>{p.line}</span></Link></li>)}</ul>;
}
/** One Slow Morocco journey. One link, never a price. */
export function Trip() {
  return <a className="trip" href="https://www.slowmorocco.com/journeys/the-last-caravan"><img src="/p/j-caravan.webp" alt="Two loaded dromedaries walking along a line of low dunes" loading="lazy" /><span><b>The Last Caravan</b><i>Nine days from Marrakech. For two of them you walk beside your own dromedaries.</i><Arrow /></span></a>;
}
export function Sources({ of }: { of: [string, string][] }) {
  return <section className="biblio"><h2>Sources</h2><ul>{of.map(([t, h]) => <li key={h}><a href={h}>{t}</a></li>)}</ul></section>;
}
const O = () => <i className="o" aria-hidden="true" />;
/** The footer template of the house (Oud: "Footer template (law)"), over this site's own night. */
export function Foot() {
  return (
    <footer className="foot">
      <div className="say">
        <nav><a href={CONTACT}>Contact</a><O /><a href="https://www.slowmorocco.com/journeys">Journeys</a></nav>
        <p>{SAY} It is curated by <a href="https://www.slowmorocco.com">Slow Morocco</a>, as part of its commitment to <a href="https://www.slowmorocco.com/morocco/responsible-travel">responsible travel</a>.</p>
        <div className="sis"><h2>Our other cultural sites</h2><ul>{SISTERS.filter((s) => s.key !== "caravans").map((s) => <li key={s.key}><a href={s.url}>{s.en}</a></li>)}</ul></div>
        <p className="fine"><span>A Slow Morocco project. © 2026. All rights reserved.</span><span><Link href="/terms">Terms</Link><O /><Link href="/privacy">Privacy</Link><O /><Link href="/intellectual-property">Intellectual Property</Link><O /><Link href="/disclaimer">Disclaimer</Link></span></p>
      </div>
      <picture><source media="(max-width:860px)" srcSet="/p/night-t.webp" /><img src="/p/night-w.webp" alt={NIGHT} loading="lazy" /></picture>
    </footer>
  );
}
