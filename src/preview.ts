import type { Work } from './content';

export function economical() {
  const c = (navigator as Navigator & {connection?: {saveData?: boolean;effectiveType?: string}}).connection;
  return !!c?.saveData || /2g|3g/.test(c?.effectiveType || '');
}

type Page = { id: string; frame: HTMLIFrameElement; ready: boolean };
let cached: Page | undefined;
let expiry = 0;
const origins = new Set<string>();
let intent = 0;
let rest = 0;
let started = false;
let predicted = false;
let showing = 0; // open sheets: during a switch the old one is still leaving when the new one arrives

/** The picture a sheet opens on. Shared, so the one fetched early is exactly the one the sheet asks for. */
export const poster = (work: Work) => ({
  src: `/clips/${work.clip}.webp`,
  srcSet: work.id === 'leafers' ? '/clips/villa.webp 768w, /clips/villa-hd.webp 2048w' : undefined,
  sizes: '(max-width:1120px) 100vw, 1120px',
});
const posters = new Map<string, HTMLImageElement>();
/** Fetches and decodes that picture while the visitor is still deciding, once per project. */
function warmPoster(work: Work) {
  if (!work.clip || posters.has(work.id)) return;
  const { src, srcSet, sizes } = poster(work), img = new Image();
  posters.set(work.id, img);
  img.onerror = () => posters.delete(work.id); // try again next time
  img.sizes = sizes;
  if (srcSet) img.srcset = srcSet;
  img.src = src;
  img.decode().catch(() => {});
}

export function evict() {
  clearTimeout(intent);
  clearTimeout(expiry);
  cached?.frame.remove();
  cached = undefined;
}

function create(work: Work): Page {
  const frame = document.createElement('iframe');
  const page = { id: work.id, frame, ready: false };
  frame.title = work.name + ', running live';
  frame.referrerPolicy = 'no-referrer';
  frame.allow = work.id === 'say' ? 'microphone; fullscreen; clipboard-write' : 'fullscreen; clipboard-write';
  frame.addEventListener('load', () => { page.ready = true; }, {once:true});
  frame.src = work.url!;
  return page;
}

export function cancelHint() { clearTimeout(intent); clearTimeout(rest); }
export function hint(work: Work, delay = 120, speculative = false) {
  if (speculative && (predicted || cached)) return;
  cancelHint();
  if (!work.url || showing || document.hidden || economical()) return;
  const origin = new URL(work.url, location.href).origin;
  if (origin !== location.origin && !origins.has(origin)) {
    origins.add(origin);
    const l = document.createElement('link');
    l.rel = 'preconnect'; l.href = origin;
    document.head.append(l);
  }
  // A short rest, so a pointer passing over the row fetches nothing. The speculative guess keeps to the page itself.
  if (!speculative) rest = window.setTimeout(warmPoster, Math.min(delay, 80), work);
  if (cached?.id === work.id) return; // its page is already prepared; the picture above may not be
  if (!('moveBefore' in Element.prototype) || document.readyState !== 'complete') return;
  intent = window.setTimeout(() => {
    if (document.hidden || showing || economical()) return;
    evict();
    predicted = true;
    const page = cached = create(work);
    const f = page.frame;
    f.inert = true;
    f.className = 'warm-frame';
    document.body.append(f);
    expiry = window.setTimeout(evict, 15000);
    if (!started) {
      started = true;
      document.addEventListener('visibilitychange', () => { if (document.hidden) evict(); });
      window.addEventListener('pagehide', evict);
    }
  }, delay);
}

export function attach(host: HTMLDivElement, work: Work, show: () => void) {
  showing++;
  let page = cached?.id === work.id ? cached : undefined;
  if (page) cached = undefined;
  evict();
  if (page) {
    try { host.moveBefore(page.frame, null); }
    catch { page.frame.remove(); page = undefined; }
  }
  if (!page) { page = create(work); host.append(page.frame); }
  const f = page.frame;
  f.className = '';
  f.inert = false;
  let raf = 0;
  const reveal = () => {
    raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => { if (f.isConnected) show(); });
    });
  };
  if (page.ready) reveal(); else f.addEventListener('load', reveal, {once:true});
  return () => {
    showing--;
    cancelAnimationFrame(raf);
    f.removeEventListener('load', reveal);
    f.remove();
  };
}
