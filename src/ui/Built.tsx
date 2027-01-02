import { memo, useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { animate, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { works, type Work } from '../content';
import { useSite } from '../App';
import { spring, reduced, finePointer } from '../motion';
import { hint, cancelHint, economical } from '../preview';
import Picked from './Picked';

// Project cards. Each one plays a real recording of the site it stands for.
// Drag them (with a mouse too), flick them, or use ← →. Tap or press-and-hold to open one.

export default function Built() {
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const { seen, open, openId } = useSite();

  const update = () => {
    const r = rail.current; if (!r) return;
    const start = r.scrollLeft < 8, end = r.scrollLeft > r.scrollWidth - r.clientWidth - 8;
    setEdge(prev => prev.start === start && prev.end === end ? prev : { start, end });
  };

  // Which card the row is at: the dot under it is dark, and each dot takes you to its card.
  const [at, setAt] = useState(0);
  const onRailScroll = () => {
    update();
    const r = rail.current; if (!r) return;
    const st = slotStarts(), L = r.scrollLeft;
    setAt(st.reduce((bi, v, i) => (Math.abs(v - L) < Math.abs(st[bi] - L) ? i : bi), 0));
  };

  const slotStarts = () => {
    const r = rail.current!;
    const pad = parseFloat(getComputedStyle(r).scrollPaddingInlineStart) || 0;
    return [...r.querySelectorAll<HTMLElement>('.card-slot')].map(s => Math.min(s.offsetLeft - pad, r.scrollWidth - r.clientWidth));
  };

  const glide = (to: number) => {
    const r = rail.current; if (!r) return;
    r.classList.add('is-gliding');
    animate(r.scrollLeft, to, { ...spring.page, onUpdate: v => { r.scrollLeft = v; }, onComplete: () => { r.classList.remove('is-gliding'); update(); } });
  };

  const step = (dir: 1 | -1) => {
    const r = rail.current; if (!r) return;
    const starts = slotStarts();
    const now = r.scrollLeft;
    const target = dir > 0 ? starts.find(s => s > now + 4) ?? starts[starts.length - 1] : [...starts].reverse().find(s => s < now - 4) ?? 0;
    glide(target);
  };

  // Mouse drag with momentum and rubber-band edges. Touch uses the phone's own scrolling.
  const drag = useRef<{ x: number; left: number; t: number; v: number; moved: boolean } | null>(null);
  const isDragging = useCallback(() => !!drag.current?.moved, []);
  const onDown = (e: RPointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: rail.current!.scrollLeft, t: performance.now(), v: 0, moved: false };
  };
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = drag.current, r = rail.current, tr = track.current; if (!d || !r || !tr) return;
      const dx = e.clientX - d.x;
      if (!d.moved && Math.abs(dx) < 6) return;
      if (!d.moved) { d.moved = true; r.classList.add('is-dragging'); }
      const now = performance.now();
      const want = d.left - dx;
      const max = r.scrollWidth - r.clientWidth;
      r.scrollLeft = Math.max(0, Math.min(max, want));
      const over = want < 0 ? -want : want > max ? max - want : 0;
      tr.style.transform = over ? `translateX(${Math.sign(over) * Math.pow(Math.abs(over), 0.72)}px)` : '';
      d.v = (e.movementX || 0) / Math.max(1, now - d.t) * 1000 * 0.6 + d.v * 0.4;
      d.t = now;
    };
    const up = () => {
      const d = drag.current, r = rail.current, tr = track.current; drag.current = null;
      if (!d || !r || !tr) return;
      if (!d.moved) return;
      const m = tr.style.transform.match(/-?[\d.]+/);
      if (m) animate(parseFloat(m[0]), 0, { ...spring.page, onUpdate: v => { tr.style.transform = `translateX(${v}px)`; } });
      const projected = r.scrollLeft - d.v * 0.32;
      const starts = slotStarts();
      const target = starts.reduce((a, b) => (Math.abs(b - projected) < Math.abs(a - projected) ? b : a), starts[0]);
      requestAnimationFrame(() => r.classList.remove('is-dragging'));
      glide(target);
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
  }, []);

  return (
    <section className="built" id="built" aria-labelledby="built-h">
      <div className="head">
        <h2 id="built-h"><Picked>Built</Picked><sup>{works.length}</sup></h2>
        <div className="head__side">
          <span className="mono seen-count" aria-live="polite">{seen.size ? `${seen.size} of ${works.length} opened` : 'Tap one to open it'}</span>
          <div className="rail-ctrl">
            <button onClick={() => step(-1)} disabled={edge.start} aria-label="Previous"><Arrow dir={-1} /></button>
            <button onClick={() => step(1)} disabled={edge.end} aria-label="Next"><Arrow dir={1} /></button>
          </div>
        </div>
      </div>
      <div className="rail" ref={rail} onPointerDown={onDown} onScroll={onRailScroll} role="list"
        onKeyDown={e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } }}>
        <div className="rail__track" ref={track}>
          {works.map((w, i) => <Card key={w.id} work={w} index={i} open={open} openId={openId} isDragging={isDragging} />)}
        </div>
      </div>
      <div className="seen-dots" role="group" aria-label="Go to a project">
        {works.map((w, i) => (
          <button key={w.id} type="button" aria-label={w.name} aria-current={i === at ? 'true' : undefined} onClick={() => glide(slotStarts()[i])}>
            <motion.i initial={false} animate={{ scale: i === at ? 1 : 0.7, opacity: i === at ? 1 : 0.3 }} transition={spring.island} />
          </button>
        ))}
      </div>
    </section>
  );
}

function Arrow({ dir }: { dir: 1 | -1 }) {
  return <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style={{ transform: dir < 0 ? 'scaleX(-1)' : undefined }}><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

// Start just before the first visible interaction in each real recording.
const cue: Record<string, number> = {eva: 5.12, pramaan: 5.18, radar: 4.9, sketch: 5.94, hush: 5.66, logic: 1.92};

// Kept out of the site context on purpose: every render of a shared-layout card makes Motion measure it again,
// so cards must not render when only the section or the current dot has changed.
const Card = memo(function Card({ work, index, open, openId, isDragging }: {
  work: Work; index: number; open: (id: string) => void; openId: string | null; isDragging: () => boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [lifted, setLifted] = useState(false);
  const hold = useRef(0);
  const start = useRef<{ x: number; y: number } | null>(null);

  // Tilt toward the pointer, a few degrees only, settling on a spring.
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [3.5, -3.5]), { stiffness: 220, damping: 22 });
  const ry = useSpring(useTransform(px, [0, 1], [-4.5, 4.5]), { stiffness: 220, damping: 22 });
  const glare = useTransform([px, py], ([x, y]: number[]) => `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.55), transparent 55%)`);

  const [near, setNear] = useState(index < 1);
  const [visible, setVisible] = useState(false);
  const still = work.id === 'scale' || work.id === 'leafers';
  useEffect(() => {
    const card = ref.current;
    if (!card) return;
    const nearby = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); nearby.disconnect(); }
    }, {rootMargin:'100px 180px'});
    const viewport = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio >= .10), {threshold:[0,.10]});
    if (index >= 1) nearby.observe(card);
    viewport.observe(card);
    return () => { nearby.disconnect(); viewport.disconnect(); };
  }, [index]);

  useEffect(() => {
    const v = video.current;
    if (!visible || openId || reduced() || economical() || !v) return;
    let idle = 0, timer = 0;
    const play = () => {
      if (document.hidden || economical()) return;
      if (v && work.clip) {
        if (!v.hasAttribute('src')) {
          v.src = '/clips/' + work.clip + '.mp4';
          if (cue[work.id]) v.currentTime = cue[work.id];
        }
        v.play().catch(() => {});
      }
    };
    const schedule = () => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(play, {timeout:650});
      else timer = window.setTimeout(play, 90);
    };
    const visibility = () => { if (document.hidden) v?.pause(); else if (document.readyState === 'complete') play(); };
    if (document.readyState === 'complete') schedule(); else addEventListener('load', schedule, {once:true});
    document.addEventListener('visibilitychange', visibility);
    return () => {
      removeEventListener('load', schedule);
      document.removeEventListener('visibilitychange', visibility);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
      v?.pause();
    };
  }, [visible, openId, work.clip]);

  // Speculate on a single lightweight first choice only on fast desktop connections.
  useEffect(() => {
    if (work.id !== 'leafers' || openId || !visible || !finePointer() || economical()) return;
    const device = navigator as Navigator & {connection?:{effectiveType?:string};deviceMemory?:number};
    if (device.connection?.effectiveType !== '4g' || (device.deviceMemory ?? 0) < 4) return;
    const timer = window.setTimeout(() => {
      if (!document.querySelector('.card:hover, .card:focus, .sheet') && document.readyState === 'complete') hint(work, 0, true);
    }, 1800);
    return () => clearTimeout(timer);
  }, [visible, work, openId]);
  const down = (e: RPointerEvent) => {
    hint(work, e.pointerType === 'touch' ? 65 : 0);
    start.current = { x: e.clientX, y: e.clientY };
    clearTimeout(hold.current);
    hold.current = window.setTimeout(() => setLifted(true), 260);
  };
  const cancel = () => { cancelHint(); clearTimeout(hold.current); setLifted(false); start.current = null; };
  const moveCheck = (e: RPointerEvent) => {
    if (finePointer()) {
      const b = ref.current!.getBoundingClientRect();
      px.set((e.clientX - b.left) / b.width); py.set((e.clientY - b.top) / b.height);
    }
    if (start.current && Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 8) cancel();
  };
  const leave = () => { px.set(0.5); py.set(0.5); cancel(); };
  const activate = () => {
    clearTimeout(hold.current);
    if (isDragging()) return;
    setLifted(false);
    open(work.id);
  };

  const isOpen = openId === work.id;

  return (
    <motion.div className="card-slot" role="listitem"
>
      <motion.button ref={ref} data-project={work.id} data-near={near || undefined} layoutId={`card-${work.id}`} className={`card${work.ink === 'light' ? ' is-light' : ''}`}
        style={{ background: work.tint, rotateX: rx, rotateY: ry, opacity: isOpen ? 0 : 1 }}
        animate={{ scale: lifted ? 1.035 : 1, boxShadow: lifted ? 'var(--shadow-lift)' : 'var(--shadow-card)' }}
        whileTap={{ scale: lifted ? 1.02 : 0.97 }}
        transition={spring.press}
        onPointerDown={down} onPointerMove={moveCheck} onPointerLeave={leave} onPointerCancel={cancel}
        onClick={activate} onPointerEnter={e => { if (e.pointerType === 'mouse' && !e.buttons) hint(work); }}
        onFocus={e => { if (e.currentTarget.matches(':focus-visible')) hint(work); }} onBlur={cancelHint} aria-label={`${work.name}: ${work.line} Open details`}>
        {work.clip ? (
          <motion.div layoutId={`media-${work.id}`} className="card__media">
            {still ? near && <img className={visible && !openId ? 'tour moving' : 'tour'} alt="" decoding="async" loading="lazy" fetchPriority="low"
                srcSet={work.id === 'leafers' ? '/clips/villa-400.webp 400w, /clips/villa.webp 768w' : undefined}
                sizes="(max-width: 720px) 78vw, 352px" draggable={false} src={'/clips/' + work.clip + '.webp'} /> :
              <>
                {near && <img alt="" draggable={false} decoding="async" fetchPriority="low" loading="lazy"
                  srcSet={work.id === 'say' ? '/clips/say-400.webp 400w, /clips/say.webp 800w' : undefined}
                  sizes="(max-width: 720px) 78vw, 352px" src={'/clips/' + work.clip + '.webp'} />}
                <video ref={video} muted playsInline loop preload="none" aria-hidden="true"
                  onPlaying={e => e.currentTarget.classList.add('playing')} />
              </>}
          </motion.div>
        ) : work.figure ? (
          <motion.div layoutId={`media-${work.id}`} className="card__figure"><b>{work.figure.value}</b><span>{work.figure.label}</span></motion.div>
        ) : null}
        <div className="card__text">
          <h3 className="card__name">{work.name}</h3>
          <p className="card__line">{work.line}</p>
          <div className="card__meta mono">
            <span className={`status${work.status === 'Live' ? ' is-live' : ''}`}><i />{work.status}</span>
            <span>{work.year}</span>
          </div>
        </div>
        <motion.span className="card__glare" style={{ background: glare }} aria-hidden="true" />
      </motion.button>
    </motion.div>
  );
});
