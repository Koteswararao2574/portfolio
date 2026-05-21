/* =========================================================
   useSkillBars.js  –  Animate skill progress bars on scroll
   ========================================================= */
import { useEffect } from 'react';

export function useSkillBars() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-bar').forEach(bar => {
            const w = bar.dataset.width;
            setTimeout(() => { bar.style.width = w; }, 200);
          });
        }
      }),
      { threshold: 0.2 }
    );

    const sections = document.querySelectorAll('.skills-section-inner');
    sections.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
