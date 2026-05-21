/* =========================================================
   useReveal.js  –  IntersectionObserver scroll-reveal hook
   ========================================================= */
import { useEffect } from 'react';

/**
 * Adds the 'visible' class to any element with class 'reveal'
 * once it enters the viewport.  Import once in App.js.
 */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const targets = document.querySelectorAll('.reveal');
    targets.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
