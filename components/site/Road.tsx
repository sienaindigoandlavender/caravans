"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/site/Parts";
import { dress, GROUND } from "@/lib/ground";
import { BASE } from "@/lib/site";
import { at, kmOf, LINE, LONG, OUALATA, STEPS, STOP_KM, when, type P } from "@/lib/walk";

// The road, followed with a finger. The circle stays where it is put, the desert passes under it, and nothing moves unless the reader moves it:
// pull the circle along the line, press the arrows, or use the keyboard. The page itself scrolls as usual everywhere else on the map.
const part = (a: number, b: number): P[] => [at(a), ...LINE.filter((_, i) => kmOf(i) > a && kmOf(i) < b), at(b)];
const line = (c: P[]) => ({ type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: c } });
const PX = (p: P) => `${((p[0] + 8) * 19).toFixed(1)} ${((31.8 - p[1]) * 20).toFixed(1)}`, D = (c: P[]) => "M" + c.map(PX).join("L");
const near = (k: number) => STOP_KM.reduce((n, x, i) => (x <= k + 40 ? i : n), 0);

export default function Road() {
  const box = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null), map = useRef<any>(null), km = useRef(0), going = useRef(0);
  const [k, setK] = useState(0), [failed, setFailed] = useState(false), [touched, setTouched] = useState(false);
  const n = near(k), s = STEPS[n];

  const put = useCallback((x: number) => {
    km.current = Math.max(0, Math.min(LONG, x)); setK(km.current);
    const m = map.current; if (!m) return;
    m.jumpTo({ center: at(km.current) });
    m.getSource("done")?.setData(line(part(0, Math.max(0.5, km.current))));
  }, []);
  const walk = useCallback((to: number) => {
    cancelAnimationFrame(going.current); setTouched(true);
    const from = km.current, d = Math.abs(to - from), t0 = performance.now(), T = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1400 + d * 3.4;
    const f = (t: number) => { const p = T ? Math.min(1, (t - t0) / T) : 1; put(from + (to - from) * (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2)); if (p < 1) going.current = requestAnimationFrame(f); };
    going.current = requestAnimationFrame(f);
  }, [put]);

  useEffect(() => {
    let gone = false, m: any;
    const start = async () => {
      try {
        const key = process.env.NEXT_PUBLIC_MAPBOX_TOKEN, { default: mb } = await import("mapbox-gl");
        if (gone) return; if (!key || !mb.supported()) throw 0;
        mb.accessToken = key; const wide = innerWidth > 860;
        m = map.current = new mb.Map({ container: box.current!, center: at(km.current), zoom: wide ? 6.7 : 6.1, interactive: false, attributionControl: false, fadeDuration: 0, style: GROUND as any });
        m.addControl(new mb.AttributionControl({ compact: true }));
        m.on("style.load", () => {
          dress(m); m.setTerrain(null); m.setFog(null); m.removeLayer("m"); // only one line on this map, the road
          m.addLayer({ id: "sand", type: "background", paint: { "background-color": "#e0bd8e", "background-opacity": 0.38 } });
          m.addSource("road", { type: "geojson", data: line(part(0, OUALATA)) }); m.addSource("round", { type: "geojson", data: line(part(OUALATA, LONG)) }); m.addSource("done", { type: "geojson", data: line(part(0, Math.max(0.5, km.current))) });
          m.addLayer({ id: "road", type: "line", source: "road", paint: { "line-color": "#1f2f66", "line-width": 1.2 } });
          m.addLayer({ id: "round", type: "line", source: "round", layout: { "line-cap": "round" }, paint: { "line-color": "#1f2f66", "line-width": 1.8, "line-dasharray": [0.1, 3.2] } });
          m.addLayer({ id: "done", type: "line", source: "done", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#1f2f66", "line-width": 3 } });
        });
        STEPS.forEach((x, i) => { if (!x.pin) return; const e = document.createElement("div"); e.className = "stopname"; e.innerHTML = "<b></b>"; e.firstElementChild!.textContent = x.pin; new mb.Marker({ element: e, anchor: "center" }).setLngLat(at(STOP_KM[i])).addTo(m); });
        let w = innerWidth; m.on("resize", () => { if ((innerWidth > 860) !== (w > 860)) m.jumpTo({ zoom: innerWidth > 860 ? 6.7 : 6.1 }); w = innerWidth; });
      } catch { if (!gone) setFailed(true); }
    };
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: "90% 0px" });
    io.observe(box.current!);
    return () => { gone = true; io.disconnect(); cancelAnimationFrame(going.current); map.current = null; m?.remove(); };
  }, []);

  // The finger: how far it went along the direction of the line, as kilometres of ground.
  const last = useRef<P | null>(null);
  const down = (e: React.PointerEvent) => { cancelAnimationFrame(going.current); last.current = [e.clientX, e.clientY]; ring.current!.setPointerCapture(e.pointerId); setTouched(true); };
  const move = (e: React.PointerEvent) => {
    if (!last.current) return;
    const dx = e.clientX - last.current[0], dy = e.clientY - last.current[1]; last.current = [e.clientX, e.clientY];
    const c = at(km.current), a = at(km.current - 25), b = at(km.current + 25), cos = Math.cos((c[1] * Math.PI) / 180), vx = (b[0] - a[0]) * cos, vy = a[1] - b[1], L = Math.hypot(vx, vy);
    const z = map.current?.getZoom?.() ?? 6.4, per = (40075 * cos) / (512 * 2 ** z);
    put(km.current + ((dx * vx + dy * vy) / L) * per * 1.7);
  };
  const up = () => { last.current = null; };
  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowDown: 25, ArrowRight: 25, ArrowUp: -25, ArrowLeft: -25, PageDown: 150, PageUp: -150 }[e.key];
    if (d) { e.preventDefault(); put(km.current + d); } else if (e.key === "Home") { e.preventDefault(); walk(0); } else if (e.key === "End") { e.preventDefault(); walk(LONG); }
  };
  const next = STOP_KM.findIndex((x) => x > k + 1), prev = STOP_KM.reduce((o, x, i) => (x < k - 1 ? i : o), -1);
  return (
    <section className={`road${failed ? " no" : ""}`} aria-label="The road, day by day">
      <div className="ground">
        <div className="g notranslate" translate="no" ref={box} />
        <div className="ring" ref={ring} role="slider" tabIndex={0} aria-label="Follow the road" aria-orientation="vertical" aria-valuemin={0} aria-valuemax={Math.round(LONG)} aria-valuenow={Math.round(k)} aria-valuetext={`${when(k)}, ${s.name}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}><i /></div>
        {!touched && <p className="hint">Put your finger on the circle and pull it south.</p>}
      </div>
      <div className="say2">
        <p className="day">{when(k)}</p>
        <h2>{s.name}</h2>
        <p className="tx" aria-live="polite">{s.text}{s.to && <> <Link className="more" href={`${BASE}/${s.to}`}>{s.to === "guide" ? "The guide" : `More about ${s.name}`}</Link></>}</p>
        <nav aria-label="Stops">
          <button type="button" aria-label="Back" disabled={prev < 0} onClick={() => walk(STOP_KM[prev])}><svg viewBox="0 0 46 18" fill="none" stroke="currentColor" aria-hidden="true"><path d="M46 9H1M9 1L1 9l8 8" /></svg></button>
          <button type="button" aria-label="Walk on" disabled={next < 0} onClick={() => walk(STOP_KM[next])}><Arrow /></button>
        </nav>
        <svg className="chart" viewBox="-6 0 112 368" aria-hidden="true"><path d={D(part(0, OUALATA))} /><path className="rnd" d={D(part(OUALATA, LONG))} />{k > 1 && <path className="dn" d={D(part(0, k))} />}{STOP_KM.map((x, i) => STEPS[i].pin && <circle key={i} cx={PX(at(x)).split(" ")[0]} cy={PX(at(x)).split(" ")[1]} r="2.4" />)}<circle className="me" cx={PX(at(k)).split(" ")[0]} cy={PX(at(k)).split(" ")[1]} r="6" /></svg>
      </div>
    </section>
  );
}
