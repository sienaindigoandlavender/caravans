// The ground under every map of the site: satellite, relief, the border of Morocco. Read by components/site/Land.tsx and Road.tsx.
import { BORDER } from "@/lib/border";
export const COUNTRY: [[number, number], [number, number]] = [[-17.3, 20.8], [-0.9, 36.1]];
/** Morocco and the whole desert, down to the river Niger. */
export const FAR: [[number, number], [number, number]] = [[-17.3, 14.2], [0.2, 36.1]];
// The desert comes out lime yellow in these tiles: the hue and the saturation bring it back to sand.
export const GROUND = { version: 8, sources: { ground: { type: "raster", tileSize: 256, maxzoom: 14, tiles: ["https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg"], attribution: '<a href="https://cloudless.eox.at" target="_blank" rel="noopener">Sentinel-2 cloudless by EOX IT Services GmbH</a> (contains modified Copernicus Sentinel data 2016 &amp; 2017), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>' } }, layers: [{ id: "sea", type: "background", paint: { "background-color": "#0d2233" } }, { id: "ground", type: "raster", source: "ground", paint: { "raster-hue-rotate": -14, "raster-contrast": -0.04, "raster-saturation": -0.5, "raster-brightness-max": 0.9 } }] };
export function dress(map: any) {
  map.addSource("dem", { type: "raster-dem", url: "mapbox://mapbox.mapbox-terrain-dem-v1", tileSize: 512, maxzoom: 14 }); map.setTerrain({ source: "dem", exaggeration: 1.5 });
  map.setFog({ range: [1.5, 12], color: "#dfe7ea", "high-color": "#5f8fb8", "horizon-blend": 0.06, "space-color": "#0d2233", "star-intensity": 0 });
  map.addSource("m", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [BORDER] } } });
  map.addLayer({ id: "m", type: "line", source: "m", paint: { "line-color": "#fff", "line-width": 1.5, "line-opacity": ["interpolate", ["linear"], ["zoom"], 5.5, 0.95, 7.5, 0] } });
}
/** The drawn country, when the map cannot load (viewBox 0 0 286 300). */
export const X = (l: number) => (l + 17.3) * 17.4, Y = (l: number) => (36.1 - l) * 19.6;
export const SHAPE = "M" + BORDER.map(([a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join("L") + "Z";
