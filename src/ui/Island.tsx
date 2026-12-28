import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useSite, type Section } from '../App';
import { DUSK, jaipurTime, momentAt, skyNow } from '../sky';
import { understand, nameOf, suggestions } from '../commands';
import { works } from '../content';
import { spring, finePointer } from '../motion';
import { useGlass } from '../glass';

// The Dynamic Island: it always says one true, useful thing (the time in Jaipur, where you are on the page,
// what is open) and opens into a place to type or say what you want.

type SpeechRec = { lang: string; interimResults: boolean; start(): void; stop(): void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> & { length: number } }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };
const Recognition = typeof window === "undefined" ? undefined : (window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec }).SpeechRecognition
  ?? (window as unknown as { webkitSpeechRecognition?: new () => SpeechRec }).webkitSpeechRecognition;

const sectionLabel: Record<Section, string> = { top: '', built: `Built · ${works.length} things`, now: 'Working on now', write: 'Write to me' };

export default function Island() {
  const site = useSite();
  const [time, setTime] = useState(jaipurTime());
  const [sky, setSky] = useState(() => skyNow(momentAt(DUSK)));
  const [expanded, setExpanded] = useState(false);
  const [text, setText] = useState('');
  const [reply, setReply] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const shell = useRef<HTMLElement>(null);
  useGlass(shell, expanded ? 26 : 22);
  const rec = useRef<SpeechRec | null>(null);
  const hoverTimer = useRef(0);
  // The dot is the sky over Jaipur, now.
  useEffect(() => {
    const tick = () => { setTime(jaipurTime()); setSky(skyNow()); };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);
  // Track which section is on screen.
  useEffect(() => {
    const ids: Section[] = ['built', 'now', 'write'];
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) site.setSection(e.target.id as Section);
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    const top = () => { if (scrollY < innerHeight * 0.4) site.setSection('top'); };
    addEventListener('scroll', top, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', top); };
  }, [site.setSection]);

  // "/" or ⌘K opens the island from anywhere; Esc closes whatever is on top.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.('input, textarea');
      if ((e.key === '/' && !typing) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); setExpanded(true); requestAnimationFrame(() => input.current?.focus()); }
      if (e.key === 'Escape') { if (expanded) setExpanded(false); else if (site.openId) site.close(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [expanded, site]);

  const say = (msg: string) => { setReply(msg); window.setTimeout(() => setReply(r => (r === msg ? null : r)), 2600); };

  const act = (raw: string) => {
    const i = understand(raw);
    setText('');
    setExpanded(false);
    input.current?.blur();
    switch (i.kind) {
      case 'open': site.open(i.id); say(`Opening ${nameOf(i.id)}`); break;
      case 'go': site.go(i.to); say(i.to === 'write' ? 'Here’s how to reach me' : i.to === 'now' ? 'What I’m building now' : 'Here you go'); break;
      case 'link': open(i.href, '_blank', 'noopener'); say('Opening GitHub'); break;
      case 'close': site.close(); break;
      case 'help': setExpanded(true); say('Try one of these'); break;
      default: say('I don’t know that one yet. Try “open awe.land”'); setExpanded(true);
    }
  };

  const submit = (e: FormEvent) => { e.preventDefault(); if (text.trim()) act(text); };

  const listen = () => {
    if (!Recognition) return;
    if (listening) { rec.current?.stop(); return; }
    const r = new Recognition();
    r.lang = 'en-IN';
    r.interimResults = true;
    r.onresult = e => {
      const last = e.results[e.results.length - 1] as unknown as { 0: { transcript: string }; isFinal: boolean };
      setText(last[0].transcript);
      if (last.isFinal) { r.stop(); act(last[0].transcript); }
    };
    r.onend = () => setListening(false);
    r.onerror = () => { setListening(false); say('I couldn’t hear that. You can type instead.'); };
    rec.current = r;
    setListening(true);
    r.start();
  };

  const openWork = site.openId ? works.find(w => w.id === site.openId) : null;
  const sun = `radial-gradient(circle at 35% 35%, ${sky.colors[2]}, ${sky.colors[1]} 55%, ${sky.colors[0]})`;

  // What the closed island says.
  let face: React.ReactNode = 'Ayush Srivastav';
  if (site.section !== 'top' && sectionLabel[site.section]) face = sectionLabel[site.section];
  if (openWork) face = <>{openWork.name} <span style={{ opacity: .55 }}>· {openWork.status}</span></>;
  if (listening) face = 'Listening…';
  if (reply) face = reply;

  const onEnter = () => { if (!finePointer() || site.openId) return; clearTimeout(hoverTimer.current); hoverTimer.current = window.setTimeout(() => setExpanded(true), 120); };
  const onLeave = () => { clearTimeout(hoverTimer.current); if (document.activeElement !== input.current || !text) hoverTimer.current = window.setTimeout(() => setExpanded(false), 260); };

  return (
    <div className="island-wrap">
      <motion.nav layout ref={shell} className={`island lg${site.section !== 'top' || site.openId ? ' is-over-light' : ''}${expanded ? ' is-open' : ''}`} transition={spring.island} style={{ borderRadius: expanded ? 26 : 22 }}
        onPointerEnter={onEnter} onPointerLeave={onLeave} aria-label="Site">
        <motion.div layout="position" className="island__row" transition={spring.island}>
          <button className="island__face" onClick={() => { if (site.openId) site.close(); else setExpanded(v => !v); }}
            aria-expanded={expanded} aria-label={site.openId ? 'Close' : 'Open menu and search'}>
            <motion.span className="island__sun" style={{ background: sun }} animate={{ scale: listening ? [1, 1.25, 1] : 1 }} transition={listening ? { repeat: Infinity, duration: 1.1 } : spring.press} />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={reply ?? (listening ? 'listen' : site.openId ?? site.section + time)}
                initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                transition={{ duration: .28, ease: [.22, 1, .36, 1] }}>{face}</motion.span>
            </AnimatePresence>
          </button>
          {site.openId && (
            <motion.button className="island__close" onClick={site.close} aria-label="Close" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring.island}>
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </motion.button>
          )}
        </motion.div>
        <AnimatePresence initial={false}>
          {expanded && !site.openId && (
            <motion.div key="panel" className="island__panel" initial={{ opacity: 0, filter: 'blur(6px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(6px)', transition: { duration: .12 } }} transition={{ duration: .25, delay: .06 }}>
              <form className="island__ask" onSubmit={submit}>
                <input ref={input} value={text} onChange={e => setText(e.target.value)} placeholder="Type what you want…" aria-label="Type what you want" enterKeyHint="go" autoComplete="off" />
                {Recognition && (
                  <button type="button" className={`island__mic${listening ? ' is-on' : ''}`} onClick={listen} aria-label={listening ? 'Stop listening' : 'Speak instead'}>
                    <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true"><rect x="4" y="1" width="6" height="10" rx="3" fill="currentColor" /><path d="M1.5 8.5a5.5 5.5 0 0 0 11 0M7 14v3" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" /></svg>
                  </button>
                )}
              </form>
              <div className="island__chips">
                {suggestions.map(s => <button key={s} onClick={() => act(s)}>{s}</button>)}
              </div>
              <div className="island__nav">
                <button onClick={() => { setExpanded(false); site.go('built'); }}>Built</button>
                <button onClick={() => { setExpanded(false); site.go('now'); }}>Now</button>
                <button onClick={() => { setExpanded(false); site.go('write'); }}>Write</button>
                <a className="ext" href="https://github.com/srvstav" target="_blank" rel="noopener">GitHub ↗</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
