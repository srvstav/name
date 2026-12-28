import type { Transition } from 'motion/react';

// One motion vocabulary for the whole site. Springs, not curves, so every move can be interrupted mid-way
// and keeps its speed, as on iOS. visualDuration is how long the move looks; bounce is overshoot (0 = none).
export const spring = {
  /** Sheets and cards growing into sheets: settled, barely any overshoot (iOS default modal feel). */
  sheet: { type: 'spring', visualDuration: 0.36, bounce: 0.065 } as Transition,
  /** The island changing shape: a little more alive, it is the playful element. */
  island: { type: 'spring', visualDuration: 0.42, bounce: 0.22 } as Transition,
  /** Press and release: fast in, soft out. */
  press: { type: 'spring', visualDuration: 0.18, bounce: 0.2 } as Transition,
  /** Things arriving on screen for the first time. */
  enter: { type: 'spring', visualDuration: 0.32, bounce: 0 } as Transition,
  /** Paging the rail after a drag. */
  page: { type: 'spring', visualDuration: 0.55, bounce: 0.06 } as Transition,
};

export const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;
