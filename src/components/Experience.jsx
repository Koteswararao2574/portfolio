/* Experience.jsx — internship card */
import React from 'react';
import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" style={{ padding:'6rem 2rem', maxWidth:1200, margin:'0 auto' }}>
      <div className="reveal">
        <div className="section-label">Work History</div>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.8rem,3.5vw,2.75rem)', fontWeight:800, letterSpacing:'-1.5px', marginBottom:'1rem' }}>Experience</h2>
        <p style={{ fontSize:'1.05rem', color:'var(--text-2)', maxWidth:540, lineHeight:1.7, marginBottom:'3.5rem' }}>Hands-on industry exposure through structured internship programs.</p>
      </div>

      {experience.map((exp, i) => (
        <div key={i} className="reveal" style={{
          background:'var(--bg-card)', border:'1px solid var(--border)',
          borderRadius:'var(--r-xl)', padding:'2.5rem',
          display:'flex', gap:'2rem', alignItems:'flex-start',
          transition:'all var(--tr)', position:'relative', overflow:'hidden',
          marginBottom:'1.5rem',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-h)'; e.currentTarget.style.transform='translateX(4px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)';   e.currentTarget.style.transform='translateX(0)'; }}
        >
          {/* Left accent bar */}
          <div style={{ position:'absolute', left:0, top:0, bottom:0, width:4, background:'var(--grad)' }} />

          {/* Logo */}
          <div style={{
            width:64, height:64, borderRadius:'var(--r)', flexShrink:0,
            background:exp.logoBg, display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:'var(--font-d)', fontWeight:800, fontSize:'1.1rem', color:'white',
          }}>{exp.logo}</div>

          <div>
            <div style={{ fontFamily:'var(--font-d)', fontSize:'1.2rem', fontWeight:700, marginBottom:'.25rem' }}>{exp.role}</div>
            <div style={{ fontSize:'.9rem', color:'var(--accent-1)', fontWeight:500, marginBottom:'.25rem' }}>{exp.company}</div>
            <div style={{ fontSize:'.8rem', color:'var(--text-muted)', marginBottom:'1rem' }}>📅 {exp.period}</div>
            <ul style={{ listStyle:'none', padding:0 }}>
              {exp.points.map((pt,j) => (
                <li key={j} style={{ fontSize:'.9rem', color:'var(--text-2)', paddingLeft:'1rem', position:'relative', marginBottom:'.4rem', lineHeight:1.7 }}>
                  <span style={{ position:'absolute', left:0, color:'var(--accent-1)', fontWeight:600 }}>›</span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
