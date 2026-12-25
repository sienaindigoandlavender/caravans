// The road of Ibn Battuta, Sijilmassa to Timbuktu, for components/site/Road.tsx and llms.txt.
// His own days: left on 13 February 1352, 25 days to Taghaza, ten days there, ten nights with almost no water, three days at Tisarahla,
// fires on the seventh night, Oualata "two months less a day" after Sijilmassa. The line between the names is a guess; so is the place of Tisarahla.
export type P = [number, number];
/** The road he walked, then (from Oualata) the longer way round by the king's town and the river, drawn as dots. */
const RAW: P[] = [[-4.28, 31.28], [-4.32, 30.6], [-4.5, 29.6], [-4.42, 28.4], [-4.62, 27.1], [-4.72, 25.6], [-4.88, 24.5], [-5, 23.6], [-5.18, 22.7], [-5.45, 21.9], [-5.62, 21.29], [-5.9, 20.4], [-6.22, 19.4], [-6.62, 18.3], [-7.025, 17.3], [-7.2, 16.2], [-7.1, 15], [-6.6, 14.1], [-5.7, 13.75], [-4.75, 14.2], [-4.15, 14.8], [-4.05, 15.5], [-3.7, 16.2], [-3.0094, 16.7758]];
/** The same road without corners (Catmull-Rom, SUB points between two of them). It still goes through every one. */
const SUB = 8, cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
export const LINE: P[] = RAW.flatMap((p, i) => { const n = RAW[i + 1]; if (!n) return [p]; const o = RAW[i - 1] || p, q = RAW[i + 2] || n; return Array.from({ length: SUB }, (_, k): P => [cr(o[0], p[0], n[0], q[0], k / SUB), cr(o[1], p[1], n[1], q[1], k / SUB)]); });
export interface Step { v: number; name: string; when: string; day: number; text: string; to?: string; pin?: string }
/** `v` is the corner of RAW where the step stands (a half is half-way to the next one). */
export const STEPS: Step[] = [
  { v: 0, name: "Sijilmassa", pin: "Sijilmassa", when: "Day 1", day: 1, to: "sijilmassa", text: "It is 13 February 1352. Ibn Battuta comes from Tangier, he is forty-seven, and he has already been to China. He has bought his dromedaries and fed them for four months. They leave together, he and a crowd of merchants." },
  { v: 4, name: "Nothing", when: "Day 13", day: 13, text: "Flat, then sand, then flat. They set off in the afternoon and walk late, and they stop when the guide says so. Look for a tree. There isn't one." },
  { v: 7, name: "Taghaza", pin: "Taghaza", when: "Day 25", day: 25, to: "taghaza", text: "A town where the houses are made of salt. The water is bitter and there are a great many flies. They stay ten days, fill every skin, and are glad to go." },
  { v: 8.6, name: "Ten nights", when: "Day 40", day: 40, text: "Ten nights with almost no water on the way. But it has rained, and there are pools among the rocks. They drink, and wash their clothes." },
  { v: 10, name: "Tisarahla", pin: "Tisarahla", when: "Day 45", day: 45, to: "guide", text: "Three days of rest, to mend the skins and sew sacking round them against the wind. From here one man goes on ahead, alone, with letters for Oualata. If he gets there, people will come out to meet them with water. If he doesn't, nobody will." },
  { v: 12, name: "Fires", when: "Day 55", day: 55, text: "The guide cannot see with one eye, and the other is ill, and he has not made one mistake. On the seventh night they see fires, far away. He got there." },
  { v: 14, name: "Oualata", pin: "Oualata", when: "Day 59", day: 59, to: "oualata", text: "Two months less a day. It is terribly hot. In the shade of the little palms somebody has planted watermelons." },
  { v: 23, name: "Timbuktu", pin: "Timbuktu", when: "The year after", day: 400, to: "timbuktu", text: "He went to see the king of Mali first, and stayed the winter. Then he came to Timbuktu, by the river, and left again in a boat made from a single tree. Not long after that he went home to Morocco, and told it all." },
];
const km = (a: P, b: P) => { const c = Math.cos(((a[1] + b[1]) / 2) * Math.PI / 180); return Math.hypot((b[0] - a[0]) * c, b[1] - a[1]) * 111.2; };
const SUM = LINE.reduce<number[]>((o, p, i) => [...o, i ? o[i - 1] + km(LINE[i - 1], p) : 0], []);
export const LONG = SUM[SUM.length - 1];
/** Kilometres along the line, as a corner number and back, and the point itself. */
export const kmOf = (v: number) => { const i = Math.min(Math.floor(v), LINE.length - 2); return SUM[i] + (SUM[i + 1] - SUM[i]) * (v - i); };
export const vOf = (k: number) => { let i = 0; while (i < LINE.length - 2 && SUM[i + 1] <= k) i++; return i + Math.min(1, (k - SUM[i]) / (SUM[i + 1] - SUM[i])); };
export const at = (k: number): P => { const v = vOf(Math.max(0, Math.min(LONG, k))), i = Math.min(Math.floor(v), LINE.length - 2), f = v - i, [a, b] = [LINE[i], LINE[i + 1]]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
export const STOP_KM = STEPS.map((s) => kmOf(s.v * SUB));
export const OUALATA = kmOf(14 * SUB);
/** What the calendar says at this point of the road. */
export const when = (k: number) => {
  if (k > OUALATA + 1) return "The year after";
  const i = Math.max(1, STOP_KM.findIndex((x) => x > k - 0.5)), a = STEPS[i - 1], b = STEPS[i], f = (k - STOP_KM[i - 1]) / (STOP_KM[i] - STOP_KM[i - 1]);
  const from = a.name === "Taghaza" ? 35 : a.name === "Tisarahla" ? 48 : a.day;
  return `Day ${f < 0.02 ? a.day : Math.round(from + (b.day - from) * f)}`;
};
