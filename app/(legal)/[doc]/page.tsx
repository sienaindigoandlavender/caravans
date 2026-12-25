import type { Metadata } from "next";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { CREDITS, LEGAL } from "@/lib/legal";
import { ITEMS, type Shot } from "@/lib/road";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGAL).map((doc) => ({ doc }));
type P = { params: Promise<{ doc: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const d = LEGAL[(await params).doc]; return d ? { title: d.title, description: d.description } : {}; }

// [label](href) inside a line becomes a link.
const Line = ({ t }: { t: string }) => <>{t.split(/(\[[^\]]+\]\([^)\s]+\))/).map((s, i) => { const m = s.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/); return m ? <a key={i} href={m[2]}>{m[1]}</a> : <Fragment key={i}>{s}</Fragment>; })}</>;
const Shots = ({ of }: { of: Shot[] }) => <>{of.map((f, i) => <Fragment key={f.file}>{i > 0 && ", "}<a href={"https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.file.replace(/ /g, "_"))}>{i + 1}</a></Fragment>)}</>;

export default async function Legal({ params }: P) {
  const { doc } = await params, d = LEGAL[doc];
  if (!d) notFound();
  return (
    <div className="bare doc"><section className="sec"><div>
      <h1>{d.title}</h1>
      {d.sections.map((s) => <Fragment key={s.h}><h2>{s.h}</h2>{s.p.map((t) => <p key={t}><Line t={t} /></p>)}</Fragment>)}
      {doc === "intellectual-property" && (
        <div id="credits">
          <h2>Credits</h2>
          <h3>Photographs, from Wikimedia Commons</h3>
          <p>The author and the licence are written under each photograph and on its own page.</p>
          <ul className="credits">
            {ITEMS.filter((b) => b.photos.length > 0).map((b) => <li key={b.slug}>{b.name}: <Shots of={b.photos} /></li>)}
          </ul>
          {CREDITS.map((c) => <Fragment key={c.h}><h3>{c.h}</h3><ul className="credits">{c.items.map((t) => <li key={t}><Line t={t} /></li>)}</ul></Fragment>)}
        </div>
      )}
      <p style={{ marginTop: 56, fontSize: 15 }}>Last changed 25 December 2026.</p>
    </div></section></div>
  );
}
