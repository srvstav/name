// The colour of the sky over Jaipur right now, from the sun's real altitude.
// Solar position: NOAA's simplified equations (accurate to well under a degree, plenty for colour).

const LAT = 26.9124;
const LON = 75.7873;
const rad = Math.PI / 180;

export function sunAltitude(date = new Date()): number {
  const day = (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - Date.UTC(date.getUTCFullYear(), 0, 0)) / 864e5;
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  const g = (2 * Math.PI / 365) * (day - 1 + (hours - 12) / 24);
  const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const trueSolar = hours * 60 + eqTime + 4 * LON; // minutes
  const ha = (trueSolar / 4 - 180) * rad;
  const cosZ = Math.sin(LAT * rad) * Math.sin(decl) + Math.cos(LAT * rad) * Math.cos(decl) * Math.cos(ha);
  return 90 - Math.acos(Math.min(1, Math.max(-1, cosZ))) / rad;
}

type Stop = { alt: number; colors: [string, string, string]; name: string };

// One family all day: indigo to violet to lilac, never pink or orange. The hour changes how deep it is, and
// daylight leans a little bluer. The first two colours sit behind the white lettering, so they stay dark enough to read
// it (4.5:1 or better); the light is kept for the far corner.
const stops: Stop[] = [
  { alt: -18, colors: ['#0d0838', '#2c12a0', '#6a30dd'], name: 'night' },
  { alt: -6, colors: ['#2a10b0', '#5b27d0', '#b570e2'], name: 'twilight' },
  { alt: 0, colors: ['#3a14c8', '#6c33da', '#cf8ae3'], name: 'sunrise' },
  { alt: 8, colors: ['#4114da', '#7036dc', '#d59aec'], name: 'low sun' },
  { alt: 30, colors: ['#3a1edc', '#6238e2', '#b9a0f5'], name: 'daylight' },
  { alt: 90, colors: ['#3026d8', '#5442e2', '#a9b0fa'], name: 'midday' },
];

const hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) =>
  '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');

export type Sky = { colors: string[]; name: string; rising: boolean };

export function skyNow(date = new Date()): Sky {
  const alt = sunAltitude(date);
  const rising = sunAltitude(new Date(date.getTime() + 6e5)) > alt;
  const i = Math.max(0, stops.findIndex(s => s.alt >= alt) - 1);
  const a = stops[i], b = stops[Math.min(i + 1, stops.length - 1)];
  const t = b.alt === a.alt ? 0 : Math.min(1, Math.max(0, (alt - a.alt) / (b.alt - a.alt)));
  let name = t < 0.5 ? a.name : b.name;
  if (name === 'sunrise' && !rising) name = 'sunset';
  if (name === 'twilight') name = rising ? 'first light' : 'dusk';
  return { colors: a.colors.map((c, k) => mix(c, b.colors[k], t)), name, rising };
}

export const jaipurTime = (date = new Date()) =>
  new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(date).replace(' ', ' ').toLowerCase();

export const localTime = (date = new Date()) =>
  new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(date).toLowerCase();

export const inIndia = () => Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Kolkata' || Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Calcutta';

// Jaipur is UTC+5:30 all year, so its clock is plain arithmetic.
const DAY = 864e5, IST = 5.5 * 36e5;
/** How much of today has passed in Jaipur: 0 at midnight, 0.5 at noon. */
export const dayShare = (date = new Date()) => ((date.getTime() + IST) % DAY) / DAY;
/** The moment today, in Jaipur, when that share of the day has passed. */
export const momentAt = (share: number, date = new Date()) =>
  new Date(Math.floor((date.getTime() + IST) / DAY) * DAY - IST + Math.min(share * DAY, DAY - 6e4));

/** The hour the prerendered HTML shows. The first client render must use it too, or React keeps the stale colours. */
export const DUSK = 0.743; // 5:50 pm
