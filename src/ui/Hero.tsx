import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import type GrainientComponent from '../rb/Grainient';
import { me } from '../content';
import { DUSK, dayShare, momentAt, skyNow } from '../sky';
import { reduced } from '../motion';
import { useGlass } from '../glass';

// The name types itself with a typist's uneven rhythm and no mistakes.
// Pure CSS (each letter has its own delay), so it runs from the prerendered HTML before any JavaScript.
const GAPS = [70, 95, 80, 110, 75, 170, 90, 75, 105, 85, 110, 70, 95, 80, 100]; // ms before each key, ~94 ms mean
const typed = (() => {
  let t = 0;
  const keys = [...'Ayush'].map(ch => ({ ch, line: 0 })).concat([...'Srivastav'].map(ch => ({ ch, line: 1 })));
  const at = keys.map((k, i) => { t += Math.round(GAPS[i % GAPS.length] * .42); return { ...k, d: t }; });
  return [0, 1].map(line => at.filter(k => k.line === line).map(k => {
    const i = at.indexOf(k), next = at[i + 1];
    return { ch: k.ch, d: k.d, w: next ? next.d - k.d : 0, last: !next };
  }));
})();

// The light comes from the far corner, away from the words. Same angles as --sky-angle in styles.css.
const WIDE = 122, NARROW = 28;

// The first screen is a window onto the sky over Jaipur, as it is right now.
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Built HTML and first client render must match, so both start at dusk; the real time arrives on mount.
  const [day, setDay] = useState(DUSK);

  useEffect(() => {
    const tick = () => setDay(dayShare());
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);
  const [angle, setAngle] = useState(WIDE);
  useEffect(() => {
    const narrow = matchMedia('(max-width: 820px)');
    const set = () => setAngle(narrow.matches ? NARROW : WIDE);
    set();
    narrow.addEventListener('change', set);
    return () => narrow.removeEventListener('change', set);
  }, []);

  const shown = day;
  const sky = skyNow(momentAt(shown));

  // The words fade one by one, not as a group: a fading parent would cut the glass off from the sky behind it.
  // Leaving the first screen, the window settles back like an app returning to the home screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const radius = useTransform(scrollYProgress, [0, 1], [34, 56]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  const gh = useRef<HTMLAnchorElement>(null);
  useGlass(gh);
  const still = reduced();
  const [Grainient, setSky] = useState<typeof GrainientComponent | null>(null);
  useEffect(() => {
    // Keep the CSS sky visible even when WebGL or its module isn't available.
    let active = true;
    const frame = requestAnimationFrame(() => {
      import('../rb/Grainient').then(m => { if (active) setSky(() => m.default); }).catch(() => {});
    });
    return () => { active = false; cancelAnimationFrame(frame); };
  }, []);
  return (
    <header className="hero" ref={ref} id="top">
      <motion.div className="window" style={{ scale, borderRadius: radius, background: `linear-gradient(var(--sky-angle), ${sky.colors.join(', ')})` }}>
        {Grainient && <Grainient colors={sky.colors} type="linear" angle={angle} bands={1} speed={still ? 0 : 0.35} flow={0.55}
          softness={1.1} silk={0.28} grainAmount={0.26} grainSize={0.6} grainAnimated={false}
          interactive={!still} stir={0.8} clickSwirl={false} intro={!still} />}
        <motion.div className="hero__inner" style={{ y: lift }}>
          <div className="hero__top">
            <span />
            <motion.a ref={gh} className="hero__gh lg" style={{ opacity: fade }} href={me.github} target="_blank" rel="noopener">GitHub
              <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2 9 9 2M3.5 2H9v5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </motion.a>
          </div>
          <div />
          <div className="hero__bottom">
            <div>
              <motion.div className="hero__hi" style={{ opacity: fade }}><p className="hero__hello voice fade-in">Hello, I’m</p></motion.div>
              <div className="hero__sig">
                <motion.h1 className="hero__name" aria-label={me.name} style={{ opacity: fade }}>
                  {typed.map((line, li) => (
                    <span key={li} className="type-line" aria-hidden="true">
                      {line.map(({ ch, d, w, last }, i) => (
                        <span key={i} className={`type-l${last ? ' type-last' : ''}`} style={{ '--d': `${d}ms`, '--w': `${w}ms` } as CSSProperties}>{ch}</span>
                      ))}
                    </span>
                  ))}
                </motion.h1>
              </div>
            </div>
            <motion.div className="hero__about" style={{ opacity: fade }}>
              <p className="hero__intro fade-in fade-in--late">{me.intro}</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
