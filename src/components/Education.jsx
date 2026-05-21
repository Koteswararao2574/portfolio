/* Education.jsx — vertical timeline */
import React from 'react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" style={{ padding:'6rem 2rem', maxWidth:1200, margin:'0 auto' }}>
      <div className="reveal">
        <div className="section-label">Academic Background</div>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.8rem,3.5vw,2.75rem)', fontWeight:800, letterSpacing:'-1.5px', marginBottom:'1rem' }}>Education</h2>
        <p style={{ fontSize:'1.05rem', color:'var(--text-2)', maxWidth:540, lineHeight:1.7, marginBottom:'3.5rem' }}>Building a strong foundation through academic excellence.</p>
      </div>

      <div className="edu-timeline">
        {education.map((e,i) => (
          <div key={i} className="reveal" style={{
            display:'flex', gap:'2rem', marginBottom:'2.5rem',
            transitionDelay:`${i*0.15}s`,
          }}>
            {/* Dot */}
            <div style={{
              width:50, height:50, borderRadius:'50%', flexShrink:0, zIndex:1,
              background:'var(--grad)', display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'1.25rem', boxShadow:'0 0 20px rgba(124,106,247,.3)',
            }}>{e.icon}</div>

            {/* Card */}
            <div style={{
              background:'var(--bg-card)', border:'1px solid var(--border)',
              borderRadius:'var(--r-xl)', padding:'1.75rem', flex:1,
              transition:'all var(--tr)',
            }}
              onMouseEnter={el => el.currentTarget.style.borderColor='var(--border-h)'}
              onMouseLeave={el => el.currentTarget.style.borderColor='var(--border)'}
            >
              <div style={{ fontFamily:'var(--font-d)', fontSize:'1.1rem', fontWeight:700, marginBottom:'.25rem' }}>{e.degree}</div>
              <div style={{ fontSize:'.9rem', color:'var(--accent-1)', fontWeight:500, marginBottom:'.25rem' }}>{e.school}</div>
              <div style={{ fontSize:'.82rem', color:'var(--text-muted)', marginBottom:'.6rem' }}>📅 {e.period}</div>
              <div style={{
                display:'inline-flex', alignItems:'center', gap:'.35rem',
                fontSize:'.82rem', fontWeight:600, color:'var(--accent-3)',
                background:'rgba(67,232,216,.08)', border:'1px solid rgba(67,232,216,.2)',
                borderRadius:100, padding:'.2rem .65rem', marginBottom:'.75rem',
              }}>⭐ {e.grade}</div>
              <p style={{ fontSize:'.88rem', color:'var(--text-2)', lineHeight:1.6 }}>{e.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
