import { useEffect, useRef, useState } from 'react';
import { reduced } from '../motion';

// A heading held in a phone's text selection. It is selected in the built HTML; if it is still below the
// screen when the page starts, it closes and then sweeps open, like a finger drawing the handle across.
export default function Picked({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || el.getBoundingClientRect().top < innerHeight) return;
    setClosed(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setClosed(false); io.disconnect(); } }, { rootMargin: '0px 0px -18% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref} className={`picked${closed ? ' is-closed' : ''}`}>
      <span className="picked__box" aria-hidden="true"><i className="picked__fill" /><i className="picked__start" /><i className="picked__end" /></span>
      {children}
    </span>
  );
}
