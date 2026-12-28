// liquidGL (NaughtyDuk, MIT, v3.0.0 at upstream 88f681a) refracts a snapshot of the page through a glass shape.
// It is loaded only when a sheet opens, and only where WebGL and motion are welcome. The CSS glass stays as the fallback.

type Lens = { destroy?: () => void };
type LiquidGL = (o: Record<string, unknown>) => Lens | Lens[];
declare global { interface Window { liquidGL?: LiquidGL } }

let loading: Promise<LiquidGL | null> | null = null;

function load(): Promise<LiquidGL | null> {
  if (window.liquidGL) return Promise.resolve(window.liquidGL);
  loading ??= new Promise(resolve => {
    const s = document.createElement('script');
    s.src = '/vendor/liquidGL.min.js';
    s.async = true;
    s.onload = () => resolve(window.liquidGL ?? null);
    s.onerror = () => resolve(null);
    document.head.append(s);
  });
  return loading;
}

const welcome = () =>
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData &&
  !!document.createElement('canvas').getContext('webgl2');

/** Turns every `.glass` inside `root` into refracting glass over `snapshot`. Returns a cleanup function. */
export async function glassify(root: HTMLElement, snapshot: string): Promise<() => void> {
  if (!welcome()) return () => {};
  const lib = await load();
  const targets = [...root.querySelectorAll<HTMLElement>('.glass')];
  if (!lib || !targets.length || !root.isConnected) return () => {};
  const id = `lg-${Math.random().toString(36).slice(2, 8)}`;
  targets.forEach(t => t.classList.add(id));
  try {
    const made = lib({
      target: `.${id}`, snapshot, engine: 'auto', resolution: 1.5,
      refraction: 0.02, bevelDepth: 0.1, bevelWidth: 0.2, frost: 0, magnify: 1.02,
      specular: true, shadow: false, reveal: 'fade', tilt: false,
      tint: 'rgba(255,255,255,0.08)',
    });
    targets.forEach(t => (t.dataset.liquid = 'on'));
    const lenses = Array.isArray(made) ? made : [made];
    return () => {
      lenses.forEach(l => { try { l.destroy?.(); } catch { /* already gone */ } });
      targets.forEach(t => { delete t.dataset.liquid; t.classList.remove(id); });
    };
  } catch {
    targets.forEach(t => t.classList.remove(id));
    return () => {};
  }
}
