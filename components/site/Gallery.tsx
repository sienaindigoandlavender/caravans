"use client";
import { useEffect, useRef, useState } from "react";

// Real photographs, whole, from Wikimedia Commons, in the reader's browser because Wikimedia refuses the server. The author and
// the licence of each are read from its own file page.
// Where there is no good photograph we use our own picture (file "", src /p/g-…): it carries no name, and the Disclaimer says it is made with AI.
export interface Shot { file: string; src: string; r: number; cap: string; by?: string }
type Credit = { href: string; by: string; licence: string };
const plain = (x = "") => (new DOMParser().parseFromString(x, "text/html").body.textContent || "").replace(/\s+/g, " ").trim().replace(/^This photo was taken by (.+?)\. Feel.*$/i, "$1");

/** Author and licence of each photograph, read from its own page on Wikimedia Commons. Also used by Front.tsx. */
export function useCredit(shots: Shot[]) {
  const [credit, setCredit] = useState<Record<string, Credit>>({});
  useEffect(() => {
    const commons = shots.filter((s) => s.file);
    if (commons.length) fetch("https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ action: "query", format: "json", formatversion: "2", origin: "*", prop: "imageinfo", iiprop: "url|extmetadata", titles: commons.map((s) => "File:" + s.file).join("|") }))
      .then((r) => r.json()).then((j) => { const c: Record<string, Credit> = {}; for (const g of j.query.pages) { const i = g.imageinfo?.[0]; if (i) c[g.title] = { href: i.descriptionurl, by: plain(i.extmetadata.Artist?.value), licence: plain(i.extmetadata.LicenseShortName?.value) }; } setCredit(c); }).catch(() => {});
  }, [shots]);
  return credit;
}
export const commonsPage = (f: string) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.replace(/ /g, "_"));

export default function Gallery({ shots }: { shots: Shot[] }) {
  const strip = useRef<HTMLDivElement>(null), box = useRef<HTMLElement>(null);
  const credit = useCredit(shots), [ends, setEnds] = useState([true, false]);
  const pad = () => parseFloat(getComputedStyle(strip.current!).paddingLeft);
  const at = () => { const t = strip.current!; let k = 0, best = 1e9; Array.from(t.children).forEach((x, i) => { const d = Math.abs((x as HTMLElement).offsetLeft - t.offsetLeft - pad() - t.scrollLeft); if (d < best) { best = d; k = i; } }); return k; };
  const go = (d: number) => { const t = strip.current!, x = t.children[Math.max(0, Math.min(t.children.length - 1, at() + d))] as HTMLElement; t.scrollTo({ left: x.offsetLeft - t.offsetLeft - pad(), behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); };
  useEffect(() => {
    const t = strip.current!;
    const st = () => { const m = t.children[at()].querySelector("img")!; box.current!.style.setProperty("--mid", t.offsetTop + m.offsetHeight / 2 + "px"); const a = t.scrollLeft < 4, b = t.scrollLeft > t.scrollWidth - t.clientWidth - 4; setEnds((e) => (e[0] === a && e[1] === b ? e : [a, b])); };
    const real = (i: HTMLImageElement) => { if (i.naturalWidth) { i.style.setProperty("--r", String(i.naturalWidth / i.naturalHeight)); st(); } };
    t.querySelectorAll("img").forEach((i) => (i.complete ? real(i) : i.addEventListener("load", () => real(i), { once: true })));
    t.addEventListener("scroll", st, { passive: true }); addEventListener("resize", st); st();
    return () => { t.removeEventListener("scroll", st); removeEventListener("resize", st); };
  }, [shots]);
  return (
    <section className="gal" aria-label="Pictures" ref={box}>
      <div className="strip" tabIndex={0} ref={strip} onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } }}>
        {shots.map((s, i) => { const c = credit["File:" + s.file]; return (
          <figure className="ph" key={s.src}>
            <img src={s.src} style={{ "--r": s.r } as React.CSSProperties} alt={s.cap} referrerPolicy="no-referrer" loading={i ? "lazy" : undefined} />
            <figcaption>{s.cap}{s.by && <span>Photo {s.by}</span>}{s.file && <span><a href={c?.href || "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(s.file.replace(/ /g, "_"))}>{c ? `Photo ${c.by}` : "Photo and author"}</a>, Wikimedia Commons{c?.licence && `, ${c.licence}`}</span>}</figcaption>
          </figure>
        ); })}
      </div>
      <div className="ar">
        <button type="button" className="pv" aria-label="Previous photograph" disabled={ends[0]} onClick={() => go(-1)}><svg viewBox="0 0 46 18" fill="none" stroke="currentColor" aria-hidden="true"><path d="M46 9H1M9 1L1 9l8 8" /></svg></button>
        <button type="button" className="nx" aria-label="Next photograph" disabled={ends[1]} onClick={() => go(1)}><svg viewBox="0 0 46 18" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 9h45M37 1l8 8-8 8" /></svg></button>
      </div>
    </section>
  );
}
