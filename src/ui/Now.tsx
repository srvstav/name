import { motion } from 'motion/react';
import { now, learning } from '../content';
import { spring, reduced } from '../motion';
import Picked from './Picked';

export default function Now() {
  const still = reduced();
  return (
    <section className="now" id="now" aria-labelledby="now-h">
      <div className="now__label">
        <h2 id="now-h"><Picked>Now</Picked></h2>
        <p>What I’m building this month, December 2026.</p>
      </div>
      <div>
        <ol className="now__list">
          {now.map((n, i) => (
            <motion.li key={n.what} className="now__item" >
              <h3>{n.what}</h3>
              <p>{n.detail}</p>
              {n.href && <a className="mono" href={n.href} target="_blank" rel="noopener">{n.where} ↗</a>}
            </motion.li>
          ))}
        </ol>
        <div className="learn">
          <span className="mono">Made to learn</span>
          {learning.map(l => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.name}</a>)}
        </div>
      </div>
    </section>
  );
}
