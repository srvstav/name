import { useEffect, useRef, useState } from 'react';
import { motion, useDragControls, useMotionValue, useTransform, animate, type PanInfo } from 'motion/react';
import { attach } from '../preview';
import { works } from '../content';
import { useSite } from '../App';
import { spring } from '../motion';
import { glassify } from '../liquid';

// A card grows into this sheet. Pull it down (from the picture or the grabber) to put it back.
// "Try it here" runs the real site inside the sheet, so you can use it without leaving.

const embeddable = new Set(['leafers', 'scale', 'say', 'duet', 'eva', 'pramaan', 'sketch', 'radar', 'hush', 'logic']);

export default function Sheet({ id }: { id: string }) {
  const work = works.find(w => w.id === id)!;
  const { close, sheetDrag } = useSite();
  const controls = useDragControls();
  const y = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const canTry = !!work.url && embeddable.has(id);

  const trying = canTry;
  const [loaded, setLoaded] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!trying || !host.current) return;
    const timeout = window.setTimeout(() => setSlow(true), 4500);
    const detach = attach(host.current, work, () => { clearTimeout(timeout); setLoaded(true); });
    return () => { clearTimeout(timeout); detach(); };
  }, [work, trying]);

  // Dragging the sheet down hands the page underneath back its size, live.
  useEffect(() => y.on('change', v => {
    const h = ref.current?.offsetHeight || innerHeight;
    sheetDrag.set(Math.min(1, Math.max(0, v / (h * 0.9))));
  }), [y, sheetDrag]);

  // Focus moves into the sheet and comes back to the card when it closes.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('.sheet__close')?.focus({ preventScroll: true });
    return () => before?.focus?.({ preventScroll: true });
  }, []);

  // Liquid glass on the buttons that sit over the moving picture.
  useEffect(() => {
    let undo = () => {};
    let alive = true;
    const t = setTimeout(() => {
      if (ref.current && !trying) glassify(ref.current, `#sheet-media-${id}`).then(u => { if (alive) undo = u; else u(); });
    }, 650); // after the sheet has settled, so the snapshot is of the final layout
    return () => { alive = false; clearTimeout(t); undo(); };
  }, [id, trying]);

  const end = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 140 || info.velocity.y > 700) close();
    else animate(y, 0, spring.sheet);
  };

  const light = work.ink === 'light';

  return (
    <>
      <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35 }} onClick={close} />
      <div className="sheet-host">
        <motion.div ref={ref} data-project={id} layoutId={`card-${id}`} className={`sheet${light ? ' is-light' : ''}`} role="dialog" aria-modal="true" aria-labelledby={`sheet-${id}`}
          style={{ background: work.tint, y, borderRadius: 34 }} transition={spring.sheet}
          drag="y" dragListener={false} dragControls={controls} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.04, bottom: 0.9 }} onDragEnd={end}
          exit={{ opacity: 1 }}>
          <div className="sheet__grab" onPointerDown={e => controls.start(e)} style={{ touchAction: 'none' }} aria-hidden="true" />
          <div className="sheet__scroll">
            {work.clip ? (
              <motion.div layoutId={`media-${id}`} id={`sheet-media-${id}`} className={`sheet__media${trying ? ' is-trying' : ''}`} transition={spring.sheet}
                onPointerDown={e => { if (!trying) controls.start(e); }} style={{ touchAction: trying ? 'auto' : 'none' }}>
                {trying && work.url ? (
                  <>
                    <img srcSet={id === "leafers" ? "/clips/villa.webp 768w, /clips/villa-hd.webp 2048w" : undefined} sizes="(max-width:1120px) 100vw, 1120px" src={'/clips/' + work.clip + '.webp'} alt="" aria-hidden="true" className="sheet-poster" />
                    <div ref={host} className={loaded ? 'embed ready' : 'embed'} />
                    {slow && !loaded && <a className="direct" href={work.url} target="_blank" rel="noopener">Open {work.name} ↗</a>}
                  </>
                ) : (
                  <video src={`/clips/${work.clip}.mp4`} poster={`/clips/${work.clip}.webp`} muted playsInline loop autoPlay aria-hidden="true" />
                )}
                <motion.button className="glass sheet__close" onClick={close} aria-label="Close" whileTap={{ scale: .9 }} transition={spring.press}>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div layoutId={`media-${id}`} className="sheet__media is-figure" onPointerDown={e => controls.start(e)} style={{ touchAction: 'none' }} transition={spring.sheet}>
                <b>{work.figure?.value}</b><span>{work.figure?.label}</span>
                <motion.button className="sheet__close sheet__close--plain" onClick={close} aria-label="Close" whileTap={{ scale: .9 }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                </motion.button>
              </motion.div>
            )}
            <motion.div className="sheet__body" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: .12 } }} transition={{ ...spring.enter, delay: .12 }}>
              <div>
                <h2 className="sheet__name" id={`sheet-${id}`}>{work.name}</h2>
                <p className="sheet__line voice">{work.line}</p>
                {work.body.map(p => <p className="fact" key={p}>{p}</p>)}
                {work.note && <p className="sheet__note">{work.note}</p>}
              </div>
              <dl className="sheet__facts">
                <div><dt className="mono">Status</dt><dd>{work.status}</dd></div>
                <div><dt className="mono">Made with</dt><dd>{work.made}</dd></div>
                <div><dt className="mono">Year</dt><dd>{work.year}</dd></div>
                {(work.url || work.repo) && (
                  <div><dt className="mono">Links</dt><dd className="sheet__links">
                    {work.url && <a href={work.url} target="_blank" rel="noopener">{work.urlLabel ?? work.url} ↗</a>}
                    {work.repo && <a href={work.repo} target="_blank" rel="noopener">Code on GitHub ↗</a>}
                  </dd></div>
                )}
                <div><dt className="mono">Share</dt><dd><ShareLink id={id} name={work.name} /></dd></div>
              </dl>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

function ShareLink({ id, name }: { id: string; name: string }) {
  const [done, setDone] = useState(false);
  const url = `https://ayushsrivastav.com/#${id}`;
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: name, url });
      else { await navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 1800); }
    } catch { /* the person closed the share sheet */ }
  };
  return <button className="linkish" onClick={share}>{done ? 'Link copied' : 'Send this to someone'}</button>;
}
