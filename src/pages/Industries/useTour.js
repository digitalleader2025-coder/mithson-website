import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

// Steps through `count` items once while the box is on screen; a tap ends the tour.
export default function useTour(count, ms = 3600) {
  const ref = useRef(null);
  const seen = useInView(ref, { amount: 0.4 });
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const playing = auto && seen && on < count - 1;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setOn((v) => v + 1), ms);
    return () => clearTimeout(timer);
  }, [playing, on, ms]);

  return { ref, on, playing, pick: (i) => { setAuto(false); setOn(i); } };
}
