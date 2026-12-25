"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BASE, NAME, NAV, MORE, OTHER } from "@/lib/site";
import { ITEMS } from "@/lib/road";

// The bar: the name and the house burger, nothing else (Jacqueline, 25 Dec 2026). Over an opening picture it is clear and white; once the
// picture has gone by it is paper and ink. The green menu holds the languages.
//
// Languages: French and Arabic set Google's `googtrans` cookie and reload; its script loads only for a reader who chose one.
const LANGS: [string, string, string?][] = [["en", "English"], ["fr", "Français"], ["ar", "العربية", "ar"]];
const OWN: Record<string, string> = {}; // a Tifinagh page joins here once its words are checked in IRCAM's dictionary
const read = () => { const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/), c = m ? decodeURIComponent(m[1]) : "en"; return c === "fr" || c === "ar" ? c : "en"; };
// Google keeps its own copy of the cookie on the parent address (slowmorocco.com), which every sister site can read. `write` clears every
// level, or English never comes back; `keepHome` takes the parent's copy away as the reader leaves, so a choice stays on the site it was made on.
const clear = (domain: string) => { document.cookie = `googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain}`; };
const levels = () => { const p = window.location.hostname.split("."); return p.slice(0, -1).map((_, i) => `;domain=.${p.slice(i).join(".")}`); };
const keepHome = () => levels().slice(1).forEach(clear);
const write = (value: string | null) => {
  ["", ...levels()].forEach(clear);
  if (value) document.cookie = `googtrans=${value};path=/`;
};
/** The name is never translated: on Parks Google's Arabic made it "Moroccan Parks Authority". The tab's title is left alone whole; in the text, only the name is, with the space after it, which Google drops. */
const keepName = () => {
  const t = document.querySelector("title"); t?.classList.add("notranslate"); t?.setAttribute("translate", "no");
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), found: Text[] = [];
  while (walk.nextNode()) { const n = walk.currentNode as Text; if (n.data.includes(NAME) && !n.parentElement?.closest(".notranslate, script, style")) found.push(n); }
  for (let n of found) for (let i = n.data.indexOf(NAME); i >= 0; i = n.data.indexOf(NAME)) {
    const hit = n.splitText(i), rest = hit.splitText(NAME.length + (hit.data[NAME.length] === " " ? 1 : 0)), box = document.createElement("span");
    box.className = "notranslate"; box.translate = false; hit.replaceWith(box); box.append(hit); n = rest;
  }
};
/** Only the pages that open on a picture have a clear bar. */
const FULL = new Set(["/", ...OTHER.slice(1), ...ITEMS.map((p) => `${BASE}/${p.slug}`)]);
/** Over a pale sky the bar is ink; under water it is white. */
const WHITE = new Set<string>();
const plain = (p: string) => !FULL.has(p);

export default function Bar() {
  const path = usePathname();
  const [over, setOver] = useState(!plain(path)), [open, setOpen] = useState(false), [lang, setLang] = useState("en");
  const opener = useRef<HTMLButtonElement>(null), closer = useRef<HTMLButtonElement>(null), was = useRef(false);
  useEffect(() => {
    setOpen(false);
    const look = () => { const h = document.querySelector("[data-hero]"); setOver(!!h && h.getBoundingClientRect().bottom > 54); };
    look(); addEventListener("scroll", look, { passive: true }); addEventListener("resize", look);
    return () => { removeEventListener("scroll", look); removeEventListener("resize", look); };
  }, [path]);
  useEffect(() => {
    document.body.classList.toggle("lock", open);
    if (open) closer.current?.focus({ preventScroll: true }); else if (was.current) opener.current?.focus({ preventScroll: true });
    was.current = open;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [open]);
  useEffect(() => {
    const now = read();
    setLang(now);
    if (now === "en") return;
    if (now === "ar") document.querySelectorAll<HTMLElement>(".col, .tx, .tt, .say, .big, .sm, .sec").forEach((e) => (e.dir = "rtl"));
    keepName();
    const w = window as any;
    w.googleTranslateElementInit = () => new w.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    if (!document.getElementById("gt-script")) { const s = document.createElement("script"); s.id = "gt-script"; s.async = true; s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"; document.body.appendChild(s); }
    // Google rewrites the words, so React must not swap pages underneath it: every link loads its page whole.
    const go = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
      e.preventDefault(); e.stopPropagation(); location.href = u.href;
    };
    document.addEventListener("click", go, true); addEventListener("pagehide", keepHome);
    return () => { document.removeEventListener("click", go, true); removeEventListener("pagehide", keepHome); };
  }, [path]);
  const pick = (c: string) => {
    if (c === lang) return;
    if (OWN[c]) { write(null); location.href = OWN[c]; return; }
    write(c === "en" ? null : `/en/${c}`);
    location.reload();
  };
  const name = <div className="l"><Link href="/" className="notranslate" translate="no" onClick={() => setOpen(false)}>{NAME}</Link></div>;
  return (
    <>
      <header className={over ? `top over${WHITE.has(path) ? "" : " ink"}` : "top"}>{name}<div className="r"><button type="button" ref={opener} className="claw" aria-expanded={open} aria-controls="sheet" aria-label="Open menu" onClick={() => setOpen(true)}><span /><span /></button></div></header>
      <div className={open ? "sheet on" : "sheet"} id="sheet" aria-hidden={!open} role="dialog" aria-label="Menu" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
        <div className="top">{name}<div className="r"><button type="button" ref={closer} className="claw shut" aria-label="Close menu" onClick={() => setOpen(false)}><span /><span /></button></div></div>
        <div className="in">
          <nav className="big" aria-label="Menu">{NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
          <div className="low2">
            <nav className="sm" aria-label="More">{MORE.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</nav>
            <div className="lg notranslate" translate="no" aria-label="Language" role="group">{LANGS.map(([c, l, k]) => <button key={c} type="button" lang={c} className={k} aria-current={lang === c || undefined} onClick={() => pick(c)}><i />{l}</button>)}</div>
          </div>
        </div>
      </div>
      <div id="google_translate_element" hidden />
    </>
  );
}
