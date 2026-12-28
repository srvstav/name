import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'motion/react';
import { me } from './content';
import { spring } from './motion';
import './styles.css';

// Plain facts: what each product is today, and the one concrete next step money would pay for.
const steps = [
  { name: 'Say and act', href: 'https://clible.com', label: 'clible.com', now: 'Say controls the browser by voice; speech is turned into text on your computer. act is the 0.8B model inside it: 86.1% right on 251 unseen commands, in 94 ms, offline.', next: 'Testing with ten real voices and accents. The Chrome Web Store release. A machine with more memory to train act further; the last training run ran out of memory on this laptop.' },
  { name: 'awe.land', href: 'https://awe.land', label: 'awe.land', now: 'A 3D world two people share from one link, in the browser. It is for couples who live apart. The first view loads in about 3 s, down from 10.7 s.', next: 'Evenings with real couples who live apart, to learn what they come back for. Voice calls that work on every network.' },
  { name: '100eva', href: 'https://100eva.com', label: '100eva.com', now: 'Combines several music recommenders and re-ranks after every play, love and skip. Taste stays in the browser, with no account.', next: 'A blind test against a big streaming service’s station, with real listeners. A registered business, so it can take payments.' },
  { name: 'Pramaan', href: 'https://srvstav.github.io/Pramaan/', label: 'demo', now: 'Grades housing townships on water, energy, waste and green cover, from bills checked against bank statements or satellite images. The demo townships are made up.', next: 'Grading a first real township from its own bills, with its committee using the Android app.' },
  { name: 'leafers.in', href: 'https://leafers.in', label: 'leafers.in', now: 'A photographic guide to destinations, stays and tables.', next: 'Expand local coverage and keep photo credits up to date.' },
  { name: 'radar', href: 'https://srvstav.github.io/radar/', label: 'demo', now: 'Reads AI labs, papers and forums, merges the same story, and ranks it by how useful it is today. The public page is a snapshot refreshed by hand.', next: 'A server for the engine, so the public page updates itself.' },
  { name: 'sketch', href: 'https://srvstav.github.io/sketch/', label: 'sketch', now: 'Turns course notes into labelled pictures, then asks you to fill the labels back in.', next: 'A recall test with eight students from one course: four study with sketch, four without, the same quiz three days later.' },
  { name: 'hush', href: 'https://srvstav.github.io/hush/', label: 'hush', now: 'End-to-end encrypted chat; the relay server cannot read names, messages or files.', next: 'An outside security review, before anyone trusts it with a secret.' },
];

function Back() {
  return (
    <main className="back">
      <a className="mono" href="/" style={{ color: 'var(--color-ink-soft)' }}>← ayushsrivastav.com</a>
      <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring.enter} style={{ marginTop: 28 }}>Back this work</motion.h1>
      <p className="lead">Everything here is live or has a demo you can open today. None of it earns money yet. This is what each product needs next. There is no payment form; every kind of backing starts with an email.</p>
      <ol>
        {steps.map(s => (
          <li key={s.name}>
            <h2>{s.name}<a href={s.href} target="_blank" rel="noopener">{s.label} ↗</a></h2>
            <div><p><b>Today</b>{s.now}</p><p><b>Next</b>{s.next}</p></div>
          </li>
        ))}
      </ol>
      <div className="ways">
        <div className="way"><h3>Invest</h3><p>If you invest early, write to me. I’ll show you the products running and the numbers behind them.</p></div>
        <div className="way"><h3>Grant</h3><p>If you run a grant or fellowship that fits this work, tell me about it and I’ll apply.</p></div>
        <div className="way"><h3>Sponsor</h3><p>Model, compute or hosting credits for one named product go straight into its next step above.</p></div>
      </div>
      <a className="btn" style={{ background: 'var(--color-ink)', color: 'var(--color-paper)' }} href={`mailto:${me.email}?subject=Backing%20your%20work`}>{me.email}</a>
    </main>
  );
}

document.body.style.background = 'var(--color-paper)';
createRoot(document.getElementById('root')!).render(<StrictMode><Back /></StrictMode>);
