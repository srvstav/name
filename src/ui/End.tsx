import { motion } from 'motion/react';
import Magnet from '../rb/Magnet';
import { me, works } from '../content';

// The last thing people see is the one they remember (peak-end): a thank-you and every way to reach me.
export default function End() {
  const share = async () => {
    const data = { title: me.name, text: 'Things one person built:', url: 'https://ayushsrivastav.com' };
    try { if (navigator.share) await navigator.share(data); else await navigator.clipboard.writeText(data.url); } catch { /* closed */ }
  };

  return (
    <footer className="end" id="write">
      <motion.div className="end__card" >
        <h2 className="end__thanks">Thanks for looking.</h2>
        <div className="end__actions">
          <Magnet padding={60} magnetStrength={4}>
            <a className="btn" href={`mailto:${me.email}`}>{me.email}</a>
          </Magnet>
          <a className="btn btn--ghost" href={me.github} target="_blank" rel="noopener">GitHub ↗</a>
          <a className="btn btn--ghost" href={me.x} target="_blank" rel="noopener">X ↗</a>
          <a className="btn btn--ghost" href={me.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <button className="btn btn--ghost" onClick={share}>Send this page to someone</button>
          <a className="btn btn--ghost" href="/back">Back this work →</a>
        </div>
        <nav className="end__sites" aria-label="Every site">
          {works.filter(w => w.url).map(w => <a key={w.id} href={w.url} target="_blank" rel="noopener">{w.name}</a>)}
        </nav>
        <div className="end__foot mono">
          <span>Ayush Srivastav</span>
          <span>Updated 21 December 2026</span>
        </div>
      </motion.div>
    </footer>
  );
}
