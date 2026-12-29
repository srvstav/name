import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useTransform, animate } from 'motion/react';
import { works } from './content';
import { spring, reduced } from './motion';
import Island from './ui/Island';
import Hero from './ui/Hero';
import Built from './ui/Built';
import Sheet from './ui/Sheet';
import Now from './ui/Now';
import End from './ui/End';

import GradualBlur from './rb/GradualBlur';

export type Section = 'top' | 'built' | 'now' | 'write';

type Site = {
  openId: string | null;
  open: (id: string) => void;
  close: () => void;
  seen: Set<string>;
  go: (to: Section) => void;
  section: Section;
  setSection: (s: Section) => void;
  sheetDrag: ReturnType<typeof useMotionValue<number>>; // 0 = sheet fully open, 1 = dragged away
  arrived: number; // ms timestamp of the visit
};

const Ctx = createContext<Site | null>(null);
export const useSite = () => useContext(Ctx)!;

const SEEN_KEY = 'as:seen';

export default function App() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [section, setSection] = useState<Section>('top');
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    try {
      const saved: string[] = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]');
      if (!localStorage.getItem('as:scale-v1')) {
        const old = saved.indexOf('leafers');
        if (old >= 0) saved[old] = 'scale';
        localStorage.setItem(SEEN_KEY, JSON.stringify(saved));
        localStorage.setItem('as:scale-v1', '1');
      }
      setSeen(new Set(saved.filter(id => works.some(w => w.id === id))));
    } catch { /* private mode */ }
  }, []);
  const sheetDrag = useMotionValue(1);
  const arrived = useRef(Date.now()).current;

  const open = useCallback((id: string) => {
    if (!works.some(w => w.id === id)) return;
    setOpenId(id);
    setSeen(prev => {
      const next = new Set(prev).add(id);
      try { localStorage.setItem(SEEN_KEY, JSON.stringify([...next])); } catch { /* private mode */ }
      return next;
    });
    history.replaceState(null, '', `#${id}`);
  }, []);
  const close = useCallback(() => { setOpenId(null); history.replaceState(null, '', location.pathname); }, []);

  // A shared link like ayushsrivastav.com/#duet opens that card.
  useEffect(() => {
    const id = location.hash === '#two' ? 'leafers' : location.hash.slice(1);
    if (id && works.some(w => w.id === id)) open(id);
  }, [open]);

  // While a sheet is open the page underneath must not scroll.
  useEffect(() => {
    document.documentElement.style.overflow = openId ? 'hidden' : '';
  }, [openId]);

  useEffect(() => { animate(sheetDrag, openId ? 0 : 1, spring.sheet); }, [openId, sheetDrag]);

  const go = useCallback((to: Section) => {
    const doGo = () => {
      const el = to === 'top' ? document.body : document.getElementById(to);
      if (!el) return;
      if (to === 'top') scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    };
    if (openId) { close(); setTimeout(doGo, 420); } else doGo();
  }, [openId, close]);

  const site = useMemo<Site>(() => ({ openId, open, close, seen, go, section, setSection, sheetDrag, arrived }),
    [openId, open, close, seen, go, section, sheetDrag, arrived]);

  // iOS-style depth: the page shrinks back and rounds its corners while a sheet is up, and follows the finger
  // when the sheet is dragged down.
  const scale = useTransform(sheetDrag, [0, 1], [0.94, 1]);
  const radius = useTransform(sheetDrag, [0, 1], [28, 0]);
  const dim = useTransform(sheetDrag, [0, 1], [0.55, 1]);
  const [origin, setOrigin] = useState('50% 0px');
  useEffect(() => { if (openId) setOrigin(`50% ${scrollY + innerHeight / 2}px`); }, [openId]);

  return (
    <Ctx.Provider value={site}>
      <LayoutGroup>
        <Island />
        <motion.div className="page" style={{ scale, borderRadius: radius, transformOrigin: origin, filter: useTransform(dim, d => `brightness(${d})`) }}>
          <Hero />
          <main>
            <Built />
            <Now />
          </main>
          <End />
        </motion.div>
        <AnimatePresence>{openId && <Sheet key={openId} id={openId} />}</AnimatePresence>
      </LayoutGroup>
      {section !== 'top' && <GradualBlur target="page" position="top" height="4.2rem" strength={1.4} layers={6} zIndex={50} />}
      <div aria-hidden="true" className="paper-grain" />
    </Ctx.Provider>
  );
}
