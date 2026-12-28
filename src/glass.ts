import { useEffect, type RefObject } from 'react';

// Clear liquid glass, the recipe from srvstav.github.io/two (its WebGL weather card), rebuilt as a live filter so it
// bends the real page behind it: a thick lip that pulls the backdrop inward, red, green and blue bent by different
// amounts, sharp at the edge and soft in the middle. The lit edge and its faint rainbow are painted once per size.
// Chromium runs SVG filters on a backdrop. Safari and Firefox keep the blur and the lit edge, without the bending.

const LIP = 26, BEND = 58;
const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

type Shape = { w: number; h: number; r: number };

/** Distance to the edge (negative inside) and the direction out of it, for a rounded rectangle. */
function edge(x: number, y: number, { w, h, r }: Shape) {
  const px = x - w / 2, py = y - h / 2, qx = Math.abs(px) - w / 2 + r, qy = Math.abs(py) - h / 2 + r;
  const sx = px < 0 ? -1 : 1, sy = py < 0 ? -1 : 1;
  if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy); return { d: l - r, nx: (sx * qx) / l, ny: (sy * qy) / l }; }
  return qx > qy ? { d: qx - r, nx: sx, ny: 0 } : { d: qy - r, nx: 0, ny: sy };
}

function paint(w: number, h: number, scale: number, pixel: (x: number, y: number, out: Uint8ClampedArray, i: number) => void) {
  const c = document.createElement('canvas');
  c.width = Math.round(w * scale); c.height = Math.round(h * scale);
  const g = c.getContext('2d')!, img = g.createImageData(c.width, c.height);
  for (let j = 0, i = 0; j < c.height; j++) for (let k = 0; k < c.width; k++, i += 4) pixel((k + 0.5) / scale, (j + 0.5) / scale, img.data, i);
  g.putImageData(img, 0, 0);
  return c.toDataURL();
}

const lipOf = (s: Shape) => Math.min(LIP, s.h * 0.6);

/** Red and green say which way to bend; blue says how soft the middle is. */
const bendMap = (s: Shape) => paint(s.w, s.h, 1, (x, y, out, i) => {
  const { d, nx, ny } = edge(x, y, s), t = Math.min(1, Math.max(0, -d / lipOf(s))), lip = (1 - t) ** 2.4;
  out[i] = 128 - nx * lip * 127; out[i + 1] = 128 - ny * lip * 127; out[i + 2] = 255 * smooth(0.15, 1, t); out[i + 3] = 255;
});

/** Light from the upper left on the rim, a rainbow on the far side, and a soft shine from above. */
const rimLight = (s: Shape) => paint(s.w, s.h, Math.min(2, devicePixelRatio || 1), (x, y, out, i) => {
  const { d, nx, ny } = edge(x, y, s);
  if (d > 0.6) return;
  const t = Math.min(1, Math.max(0, -d / lipOf(s))), lip = (1 - t) ** 2.4, f = nx * -0.552 + ny * -0.834;
  const rim = smooth(2.2, 0.3, Math.abs(d + 1.1)) * (0.16 + 0.74 * Math.abs(f) ** 1.6);
  const shine = 0.1 * smooth(0, 1, 1 - y / s.h) * smooth(0.15, 1, t) * (1 - t * 0.4);
  const bow = lip ** 1.5 * (0.1 + 0.3 * Math.max(0, -f)), turn = lip * 1.15 + Math.atan2(ny, nx) * 0.16;
  const c = [0, 0.33, 0.67].map(k => rim + shine + bow * (0.5 + 0.5 * Math.cos(6.283 * (k + turn))));
  const a = Math.min(1, Math.max(...c));
  if (a <= 0) return;
  for (let k = 0; k < 3; k++) out[i + k] = (255 * Math.min(1, c[k])) / a;
  out[i + 3] = 255 * a * (1 - smooth(-0.6, 0.6, d));
});

let svg: SVGSVGElement | null = null;
const made = new Map<string, { id: string; rim: string }>(); // least recently used first
const KEEP = 24;

const bends = () => {
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  return !!brands?.some(b => b.brand === 'Chromium');
};

function make(s: Shape) {
  const key = `${s.w}x${s.h}r${s.r}`, had = made.get(key);
  if (had) { made.delete(key); made.set(key, had); return had; }
  const id = `glass-${key}`;
  if (bends()) {
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('aria-hidden', 'true');
      svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
      document.body.append(svg);
    }
    const f = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    for (const [k, v] of Object.entries({ id, filterUnits: 'userSpaceOnUse', x: 0, y: 0, width: s.w, height: s.h, 'color-interpolation-filters': 'sRGB' })) f.setAttribute(k, String(v));
    const scale = 2 * Math.min(BEND, s.h * 0.6);
    const only = ['1 0 0 0 0 0 0 0 0 0 0 0 0 0 0', '0 0 0 0 0 0 1 0 0 0 0 0 0 0 0', '0 0 0 0 0 0 0 0 0 0 0 0 1 0 0'];
    f.innerHTML = `<feImage href="${bendMap(s)}" x="0" y="0" width="${s.w}" height="${s.h}" preserveAspectRatio="none" result="map"/>`
      + '<feGaussianBlur in="SourceGraphic" stdDeviation=".5" result="near"/>'
      + [0.82, 1, 1.2].map((k, n) => `<feDisplacementMap in="near" in2="map" scale="${(scale * k).toFixed(1)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix values="${only[n]} 0 0 0 1 0" result="c${n}"/>`).join('')
      + '<feBlend in="c0" in2="c1" mode="screen" result="c01"/><feBlend in="c01" in2="c2" mode="screen" result="bent"/>'
      + '<feGaussianBlur in="SourceGraphic" stdDeviation="5" result="far"/>'
      + '<feColorMatrix in="map" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0" result="middle"/>'
      + '<feComposite in="far" in2="middle" operator="in" result="soft"/><feComposite in="soft" in2="bent" operator="over"/>';
    svg.append(f);
  }
  const out = { id, rim: rimLight(s) };
  made.set(key, out);
  if (made.size > KEEP) { const [old, gone] = made.entries().next().value!; made.delete(old); document.getElementById(gone.id)?.remove(); }
  return out;
}

/** Turns an element with the class `lg` into clear glass, and keeps it exact when its size changes. */
export function useGlass(ref: RefObject<HTMLElement | null>, radius = Infinity) {
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
    const fit = () => {
      const w = el.offsetWidth, h = el.offsetHeight;
      if (w < 8 || h < 8) return;
      const { id, rim } = make({ w, h, r: Math.min(radius, h / 2) });
      el.style.setProperty('--rim', `url(${rim})`);
      if (bends()) { el.style.setProperty('--bend', `url(#${id})`); el.dataset.bends = ''; }
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, radius]);
}
