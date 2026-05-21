/* ============================================================
   App.js  –  Root component; wires theme, cursor, scroll.
   ============================================================ */
import { useEffect, useState } from 'react';
import About from './components/About';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Loading from './components/Loading';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';

export default function App() {
  const [theme,   setTheme]   = useState('light');   // 'dark' | 'light'
  const [loading, setLoading] = useState(true);

  // Apply theme class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  // Remove loading screen after 1.6 s
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  // Scroll-reveal observer (shared across all sections)
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    const els = document.querySelectorAll('.reveal');
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });

  // Skill-bar animation observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
            setTimeout(() => { bar.style.width = bar.dataset.width; }, 200);
          });
        }
      }),
      { threshold: 0.2 }
    );
    const sections = document.querySelectorAll('.skills-observe');
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  });

  // Custom cursor
  useEffect(() => {
    const dot  = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;
    let mx = 0, my = 0, rx = 0, ry = 0;

    const onMove = e => { mx = e.clientX; my = e.clientY; dot.style.left = mx+'px'; dot.style.top = my+'px'; };
    document.addEventListener('mousemove', onMove);

    const animRing = () => {
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      ring.style.left = rx+'px'; ring.style.top = ry+'px';
      requestAnimationFrame(animRing);
    };
    animRing();

    const enlarge = () => {
      dot.style.width='12px'; dot.style.height='12px';
      ring.style.width='44px'; ring.style.height='44px';
      ring.style.borderColor='var(--accent-2)';
    };
    const shrink = () => {
      dot.style.width='8px'; dot.style.height='8px';
      ring.style.width='32px'; ring.style.height='32px';
      ring.style.borderColor='var(--accent-1)';
    };
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', enlarge);
      el.addEventListener('mouseleave', shrink);
    });
    return () => document.removeEventListener('mousemove', onMove);
  }, [loading]); // re-attach after loading removes

  // Scroll-progress bar
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const onScroll = () => {
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [loading]);

  return (
    <>
      {loading && <Loading />}

      {/* Cursor elements */}
      <div id="cursor-dot"></div>
      <div id="cursor-ring"></div>

      {/* Scroll progress */}
      <div id="scroll-progress"></div>

      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <div className="divider" />
      <About />
      <div className="divider" />
      <Skills />
      <div className="divider" />
      <Projects />
      <div className="divider" />
      <Experience />
      <div className="divider" />
      <Achievements />
      <div className="divider" />
      <Education />
      <div className="divider" />
      <Contact />
      <Footer />
    </>
  );
}
