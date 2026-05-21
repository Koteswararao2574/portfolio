/* =========================================================
   useCounter.js  –  Animated number counter hook
   ========================================================= */
import { useState, useEffect } from 'react';

/**
 * @param {number}  target   – final value
 * @param {number}  duration – animation duration in ms
 * @param {boolean} start    – trigger: pass true when element enters viewport
 */
export function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;

    const step = timestamp => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}
