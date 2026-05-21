/* About.jsx — animated counters, highlights, mini bio */
import { useEffect, useRef, useState } from 'react';
import { personal } from '../data/portfolioData';

function Counter({ target, duration=2000, start }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let s = null;
    const step = ts => {
      if (!s) s = ts;
      const prog = Math.min((ts-s)/duration, 1);
      setVal(Math.floor(prog * target));
      if (prog < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return val;
}

export default function About() {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold:.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const gpa         = Counter({ target:895,   duration:1800, start:started });
  const rank        = Counter({ target:708,   duration:2000, start:started });
  const participants= Counter({ target:26000, duration:2200, start:started });
  const projects    = Counter({ target:3,     duration:1500, start:started });

  const tags = ['Java','Spring Boot','React.js','REST APIs','DSA','MySQL','Git','OOP'];

  return (
    <section id="about" style={{ padding:'6rem 2rem', maxWidth:1200, margin:'0 auto' }} ref={ref}>
      <div className="reveal">
        <div className="section-label">Who I am</div>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.8rem,3.5vw,2.75rem)', fontWeight:800, letterSpacing:'-1.5px', marginBottom:'1rem' }}>About Me</h2>
      </div>

      <div className="reveal" style={{ display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:'4rem', alignItems:'center' }} data-about-grid>

        {/* ── Stat card ── */}
        <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)', padding:'2.5rem', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:'var(--grad)' }} />

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.25rem', marginBottom:'2rem' }}>
            {[
              { num: `${projects}+`,          label:'Projects Built' },
              { num: `${(gpa/100).toFixed(2)}`,label:'Current CGPA'  },
              { num: `#${rank}`,              label:'Coding Rank'   },
              { num: `${(participants/1000).toFixed(0)}K+`, label:'Competitors' },
            ].map(s => (
              <div key={s.label} style={{ background:'var(--bg-2)', border:'1px solid var(--border)', borderRadius:'var(--r)', padding:'1.25rem', textAlign:'center' }}>
                <div className="grad-text" style={{ fontFamily:'var(--font-d)', fontSize:'2rem', fontWeight:800 }}>{s.num}</div>
                <div style={{ fontSize:'.8rem', color:'var(--text-muted)', marginTop:'.25rem' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {[
            { bg:'var(--grad)', icon:'🎓', title:'B.Tech Computer Science', sub:'Mohanbabu University · 2022–2026' },
            { bg:'linear-gradient(135deg,#0052cc,#0065ff)', icon:'💼', title:'Infosys Springboard Intern', sub:'Spring Boot · Backend Development' },
          ].map(c => (
            <div key={c.title} style={{ display:'flex', alignItems:'center', gap:'.75rem', marginBottom:'.75rem' }}>
              <div style={{ width:48, height:48, borderRadius:'var(--r)', background:c.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.3rem', flexShrink:0 }}>{c.icon}</div>
              <div>
                <div style={{ fontWeight:600, fontSize:'.9rem' }}>{c.title}</div>
                <div style={{ fontSize:'.8rem', color:'var(--text-muted)' }}>{c.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Text ── */}
        <div>
          {personal.about.split('. ').map((sent,i) => (
            <p key={i} style={{ fontSize:'1.05rem', lineHeight:1.8, color:'var(--text-2)', marginBottom:'1.25rem' }}>{sent}.</p>
          ))}
          <div style={{ display:'flex', flexWrap:'wrap', gap:'.75rem', marginTop:'1.5rem' }}>
            {tags.map(t => (
              <div key={t} style={{
                display:'inline-flex', alignItems:'center', gap:'.4rem',
                fontSize:'.82rem', fontWeight:500, color:'var(--accent-1)',
                background:'var(--glow-1)', border:'1px solid rgba(124,106,247,.2)',
                borderRadius:100, padding:'.35rem .8rem',
              }}>✦ {t}</div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media(max-width:900px){[data-about-grid]{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
