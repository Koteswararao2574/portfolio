/* Skills.jsx — animated progress bars, grouped by category */
import React from 'react';
import { skills } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" style={{ padding:'6rem 2rem', maxWidth:1200, margin:'0 auto' }}>
      <div className="reveal">
        <div className="section-label">What I know</div>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.8rem,3.5vw,2.75rem)', fontWeight:800, letterSpacing:'-1.5px', marginBottom:'1rem' }}>
          Skills & Technologies
        </h2>
        <p style={{ fontSize:'1.05rem', color:'var(--text-2)', maxWidth:540, lineHeight:1.7, marginBottom:'3.5rem' }}>
          A toolkit built through hands-on projects, internships, and constant learning.
        </p>
      </div>

      {/* Each category block is observed for bar animation */}
      <div style={{ display:'flex', flexDirection:'column', gap:'3rem' }} className="skills-observe">
        {skills.map((cat, ci) => (
          <div key={cat.category} className="reveal" style={{ transitionDelay:`${ci*0.1}s` }}>
            {/* Category title */}
            <div style={{
              fontFamily:'var(--font-d)', fontSize:'1.1rem', fontWeight:700, marginBottom:'1.25rem',
              color:'var(--text-1)', display:'flex', alignItems:'center', gap:'.75rem',
            }}>
              {cat.category}
              <div style={{ flex:1, height:1, background:'var(--border)' }} />
            </div>

            {/* Skill cards grid */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(130px,1fr))', gap:'.75rem' }}>
              {cat.items.map(s => (
                <div key={s.name}
                  style={{
                    background:'var(--bg-card)', border:'1px solid var(--border)',
                    borderRadius:'var(--r)', padding:'1.25rem 1rem',
                    textAlign:'center', cursor:'default',
                    transition:'all var(--tr)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent-1)'; e.currentTarget.style.transform='translateY(-4px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)';   e.currentTarget.style.transform='translateY(0)'; }}
                >
                  <span style={{ fontSize:'1.75rem', display:'block', marginBottom:'.6rem' }}>{s.icon}</span>
                  <div style={{ fontSize:'.82rem', fontWeight:500, color:'var(--text-2)', marginBottom:'.4rem' }}>{s.name}</div>
                  <div className="skill-bar-track">
                    <div className="skill-bar-fill" data-width={`${s.pct}%`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
