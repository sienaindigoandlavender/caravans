"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { COUNTRY, dress, FAR, GROUND, SHAPE, X, Y } from "@/lib/ground";
export interface Spot { name: string; at: [number, number]; href?: string; zoom?: number; close?: boolean; town?: string }

// The map: the real ground of Morocco, still, from Parks Morocco. `far`: the desert as well, down to the Niger.
// `whole`: every stop, and the list of them beside it.
export default function Land({ spots, dots = [], whole, left = [], what, far, all = "The places" }: { far?: boolean;  spots: Spot[]; dots?: [number, number][]; whole?: boolean; left?: string[]; what?: string; all?: string }) {
  const BOX = far ? FAR : COUNTRY;
  const box = useRef<HTMLDivElement>(null), go = useRef<(v: number) => void>(() => {}), light = useRef<(s: number | null) => void>(() => {});
  const [view, setView] = useState(-1), [failed, setFailed] = useState(false);
  const router = useRouter();
  useEffect(() => {
    let map: any, gone = false;
    const wide = () => innerWidth > 860;
    const start = async () => {
      try {
        const key = process.env.NEXT_PUBLIC_MAPBOX_TOKEN, { default: mb } = await import("mapbox-gl");
        if (gone) return;
        if (!key || !mb.supported()) throw 0;
        mb.accessToken = key;
        map = new mb.Map({ container: box.current!, bounds: BOX, maxPitch: 78, cooperativeGestures: true, attributionControl: false, style: GROUND as any });
        map.addControl(new mb.AttributionControl({ compact: true }));
        const marks = spots.map((s, n) => {
          const e = document.createElement(whole ? "a" : "div"); e.className = "pin"; e.innerHTML = "<b></b><i></i>"; if (s.town) { e.classList.add("town"); e.dataset.town = s.town; } e.querySelector("b")!.textContent = s.town ? (spots.findIndex((o) => o.town === s.town) === n ? s.town : "") : s.name;
          if (whole) { e.classList.add("all", "v"); if (left.includes(s.town || s.name)) e.classList.add("lt"); (e as HTMLAnchorElement).href = s.href!; e.setAttribute("aria-label", s.name); e.addEventListener("click", (x) => { const ev = x as MouseEvent; if (ev.metaKey || ev.ctrlKey) return; ev.preventDefault(); router.push(s.href!); }); }
          new mb.Marker({ element: e, anchor: whole ? "center" : "bottom" }).setLngLat(s.at).addTo(map);
          return e;
        });
        const show = (v: number) => {
          now = v; box.current!.parentElement!.classList.toggle("sand", !!far && v >= 0); const w = wide(), flat = v >= 0 && !!spots[v].close; if (map.getSource("dem")) map.setTerrain(flat ? null : { source: "dem", exaggeration: 1.5 });
          if (v < 0) { const c = map.cameraForBounds(BOX, { padding: w ? { top: 60, bottom: 36, left: 60, right: 60 } : { top: whole ? 40 : 145 + 40 * (spots.length + 1), bottom: 40, left: 14, right: 14 } }); if (c) map.jumpTo({ center: c.center, zoom: c.zoom, pitch: 0, bearing: 0 }); }
          else map.jumpTo({ center: spots[v].at, zoom: (spots[v].zoom || 10.6) - (w ? 0 : 0.8), pitch: spots[v].close ? 0 : 46, bearing: 0, padding: { top: w ? 60 : 200, bottom: 0, left: 0, right: 0 } });
          if (!whole) marks.forEach((m, n) => m.classList.toggle("v", v === n || (v < 0 && spots.length === 1)));
        };
        let now = -1;
        go.current = show;
        light.current = (s) => marks.forEach((m, n) => m.classList.toggle("on", n === s));
        map.on("style.load", () => {
          dress(map);
          if (dots.length) {
            map.addSource("seen", { type: "geojson", data: { type: "FeatureCollection", features: dots.map((c) => ({ type: "Feature", properties: {}, geometry: { type: "Point", coordinates: c } })) } });
            map.addLayer({ id: "seen", type: "circle", source: "seen", paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 4, 3.2, 10, 6], "circle-color": "#fff", "circle-opacity": 0.92, "circle-stroke-color": "#0E7A55", "circle-stroke-width": 1.4 } });
          }
          show(now);
        });
        let w0 = innerWidth; map.on("resize", () => { if (innerWidth !== w0) { w0 = innerWidth; show(now); } });
      } catch { if (!gone) setFailed(true); }
    };
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: "90% 0px" });
    io.observe(box.current!);
    return () => { gone = true; io.disconnect(); map?.remove(); };
    // The map is built once a page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pick = (v: number) => { setView(v); go.current(v); };
  return (
    <section className={`land${whole ? " whole" : ""}${failed ? " no" : ""}`} aria-label="On the map">
      <div className="g notranslate" translate="no" ref={box} />
      {failed && <svg className="drawn" viewBox="0 0 286 300" aria-hidden="true"><path d={SHAPE} />{dots.map(([a, b], i) => <circle key={i} cx={X(a)} cy={Y(b)} r="1.8" />)}{spots.map((s) => <circle key={s.name} cx={X(s.at[0])} cy={Y(s.at[1])} r="4" />)}</svg>}
      {whole ? (
        <nav className="bt" aria-label={all}>{spots.map((s, n) => <a key={s.name} href={s.href} onMouseEnter={() => light.current(n)} onMouseLeave={() => light.current(null)} onFocus={() => light.current(n)} onBlur={() => light.current(null)}>{s.name}</a>)}</nav>
      ) : !failed && spots.length > 0 && (
        <div className="bt">{[far ? "The Sahara" : "The country", ...spots.map((s) => s.name)].map((l, n) => <button key={l} type="button" aria-pressed={view === n - 1} onClick={() => pick(n - 1)}>{l}</button>)}</div>
      )}
      {dots.length > 0 && <p className="cap">Every point is a place where somebody has seen {what}, from iNaturalist.</p>}
    </section>
  );
}
