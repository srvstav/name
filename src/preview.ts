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
let started = false;
let predicted = false;
let showing = false;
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

export function cancelHint() { clearTimeout(intent); }
export function hint(work: Work, delay = 120, speculative = false) {
  if (speculative && (predicted || cached)) return;
  cancelHint();
  if (!work.url || showing || document.hidden || economical() || cached?.id === work.id) return;
  const origin = new URL(work.url, location.href).origin;
  if (origin !== location.origin && !origins.has(origin)) {
    origins.add(origin);
    const l = document.createElement('link');
    l.rel = 'preconnect'; l.href = origin;
    document.head.append(l);
  }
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
  showing = true;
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
    showing = false;
    cancelAnimationFrame(raf);
    f.removeEventListener('load', reveal);
    f.remove();
  };
}
