/* Achievements.jsx — achievement cards + certifications */
import React from 'react';
import { achievements, certifications } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" style={{ padding:'6rem 2rem', maxWidth:1200, margin:'0 auto' }}>
      <div className="reveal">
        <div className="section-label">Recognition</div>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.8rem,3.5vw,2.75rem)', fontWeight:800, letterSpacing:'-1.5px', marginBottom:'3.5rem' }}>Achievements</h2>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))', gap:'1.25rem' }}>
        {achievements.map((a,i) => (
          <div key={i} className="reveal" style={{
            background:'var(--bg-card)', border:'1px solid var(--border)',
            borderRadius:'var(--r-xl)', padding:'2rem',
            position:'relative', overflow:'hidden',
            transition:'all var(--tr)',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent-1)'; e.currentTarget.style.transform='translateY(-4px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)';   e.currentTarget.style.transform='translateY(0)'; }}
          >
            <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'var(--grad)' }} />
            <div style={{ fontSize:'2.5rem', marginBottom:'1rem' }}>{a.icon}</div>
            <div className="grad-text" style={{ fontFamily:'var(--font-d)', fontSize:'2.5rem', fontWeight:800, lineHeight:1, marginBottom:'.5rem' }}>{a.number}</div>
            <div style={{ fontWeight:600, fontSize:'.95rem', marginBottom:'.4rem' }}>{a.label}</div>
            <div style={{ fontSize:'.88rem', color:'var(--text-2)', lineHeight:1.6 }}>{a.sub}</div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div style={{ marginTop:'4rem' }}>
        <div className="section-label" style={{ marginBottom:'1.5rem' }}>Certifications</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))', gap:'1rem' }}>
          {certifications.map((c,i) => (
            <div key={i} className="reveal" style={{
              background:'var(--bg-card)', border:'1px solid var(--border)',
              borderRadius:'var(--r)', padding:'1.5rem',
              display:'flex', alignItems:'center', gap:'1rem',
              transition:'all var(--tr)',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent-1)'; e.currentTarget.style.transform='translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)';   e.currentTarget.style.transform='translateY(0)'; }}
            >
              <div style={{ width:48, height:48, borderRadius:'var(--r-sm)', background:c.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.5rem', flexShrink:0 }}>{c.icon}</div>
              <div>
                <div style={{ fontWeight:600, fontSize:'.95rem', marginBottom:'.2rem' }}>{c.name}</div>
                <div style={{ fontSize:'.8rem', color:'var(--text-muted)' }}>{c.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
