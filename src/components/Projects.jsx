/* Projects.jsx — project cards with real image support + graceful fallback */
import React, { useState } from 'react';
import { projects } from '../data/portfolioData';

function ProjectCard({ p, index }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        background:'var(--bg-card)', border:'1px solid var(--border)',
        borderRadius:'var(--r-xl)', overflow:'hidden',
        display:'flex', flexDirection:'column',
        transition:'all var(--tr)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--accent-1)';
        e.currentTarget.style.transform   = 'translateY(-6px)';
        e.currentTarget.style.boxShadow   = '0 20px 60px rgba(124,106,247,.12)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.transform   = 'translateY(0)';
        e.currentTarget.style.boxShadow   = 'none';
      }}
    >
      {/* ── Project image / fallback ── */}
      <div style={{ height:200, position:'relative', overflow:'hidden', flexShrink:0 }}>
        {p.image && !imgError ? (
          /* Real screenshot */
          <>
            <img
              src={p.image}
              alt={p.title}
              onError={() => setImgError(true)}
              style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'top', display:'block' }}
            />
            {/* Subtle gradient overlay so title always readable */}
            <div style={{
              position:'absolute', bottom:0, left:0, right:0, height:70,
              background:'linear-gradient(transparent, rgba(0,0,0,.55))',
            }} />
          </>
        ) : (
          /* Gradient fallback */
          <div style={{
            width:'100%', height:'100%',
            background: p.gradFallback,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'3.5rem',
          }}>
            {p.icon}
          </div>
        )}
      </div>

      {/* ── Body ── */}
      <div style={{ padding:'1.5rem', flex:1, display:'flex', flexDirection:'column' }}>
        <div style={{ fontFamily:'var(--font-d)', fontSize:'1.15rem', fontWeight:700, marginBottom:'.6rem' }}>{p.title}</div>

        <ul style={{ flex:1, listStyle:'none', padding:0 }}>
          {p.description.map((d,i) => (
            <li key={i} style={{ fontSize:'.88rem', lineHeight:1.7, color:'var(--text-2)', paddingLeft:'1rem', position:'relative', marginBottom:'.35rem' }}>
              <span style={{ position:'absolute', left:0, color:'var(--accent-1)', fontWeight:600 }}>›</span>
              {d}
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:'.5rem', margin:'1.25rem 0' }}>
          {p.tech.map(t => (
            <span key={t} style={{
              fontSize:'.75rem', fontWeight:500, color:'var(--text-muted)',
              background:'var(--bg-2)', border:'1px solid var(--border)',
              borderRadius:100, padding:'.25rem .65rem',
            }}>{t}</span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display:'flex', gap:'.75rem' }}>
          {[
            { href: p.github, label:'💻 GitHub'    },
            { href: p.demo,   label:'🔗 Live Demo'  },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={{
              display:'inline-flex', alignItems:'center', gap:'.4rem',
              fontSize:'.82rem', fontWeight:500, color:'var(--accent-1)',
              border:'1px solid rgba(124,106,247,.25)', background:'var(--glow-1)',
              borderRadius:100, padding:'.35rem .85rem', textDecoration:'none',
              transition:'all var(--tr)',
            }}
              onMouseEnter={e=>{ e.currentTarget.style.background='rgba(124,106,247,.18)'; e.currentTarget.style.borderColor='var(--accent-1)'; }}
              onMouseLeave={e=>{ e.currentTarget.style.background='var(--glow-1)';         e.currentTarget.style.borderColor='rgba(124,106,247,.25)'; }}
            >{l.label}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding:'6rem 2rem', maxWidth:1200, margin:'0 auto' }}>
      <div className="reveal">
        <div className="section-label">What I've built</div>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.8rem,3.5vw,2.75rem)', fontWeight:800, letterSpacing:'-1.5px', marginBottom:'1rem' }}>Projects</h2>
        <p style={{ fontSize:'1.05rem', color:'var(--text-2)', maxWidth:540, lineHeight:1.7, marginBottom:'3.5rem' }}>
          Real-world applications built to solve actual problems. Add screenshots to <code style={{ background:'var(--bg-2)', padding:'.1rem .4rem', borderRadius:4, fontSize:'.85rem' }}>src/assets/images/</code> and link them in <code style={{ background:'var(--bg-2)', padding:'.1rem .4rem', borderRadius:4, fontSize:'.85rem' }}>portfolioData.js</code>.
        </p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px,1fr))', gap:'1.5rem' }}>
        {projects.map((p, i) => (
          <div key={p.title} className="reveal" style={{ transitionDelay:`${i*0.12}s` }}>
            <ProjectCard p={p} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
