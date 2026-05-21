/* Navbar.jsx — sticky glassmorphism nav with mobile hamburger */
import React, { useState, useEffect } from 'react';

const NAV_LINKS = ['About','Skills','Projects','Experience','Achievements','Education','Contact'];

export default function Navbar({ theme, setTheme }) {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const scrollTo = id => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:900,
        height:64, padding:'0 2rem',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
        borderBottom:`1px solid var(--border)`,
        background: scrolled
          ? (theme==='dark' ? 'rgba(10,10,15,.85)' : 'rgba(245,244,255,.9)')
          : 'transparent',
        transition:'background .3s ease',
      }}>
        {/* Logo */}
        <div className="grad-text" style={{ fontFamily:'var(--font-d)', fontWeight:800, fontSize:'1.25rem', letterSpacing:'-0.5px' }}>
          KN.
        </div>

        {/* Desktop links */}
        <div style={{ display:'flex', gap:'.15rem', alignItems:'center' }} className="hide-mobile">
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l.toLowerCase())}
              style={{
                fontFamily:'var(--font-b)', fontSize:'.875rem', fontWeight:400,
                color:'var(--text-2)', background:'none', border:'none',
                padding:'.4rem .85rem', borderRadius:100, cursor:'pointer',
                transition:'all var(--tr)',
              }}
              onMouseEnter={e => { e.target.style.color='var(--text-1)'; e.target.style.background='var(--border)'; }}
              onMouseLeave={e => { e.target.style.color='var(--text-2)'; e.target.style.background='none'; }}
            >{l}</button>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display:'flex', gap:'.75rem', alignItems:'center' }}>
          <button onClick={() => setTheme(t => t==='dark'?'light':'dark')}
            style={{
              width:38, height:38, borderRadius:'50%',
              border:'1px solid var(--border)', background:'var(--bg-card)',
              color:'var(--text-2)', cursor:'pointer',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'1.1rem', transition:'all var(--tr)',
            }}
            onMouseEnter={e=>e.currentTarget.style.borderColor='var(--accent-1)'}
            onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'}
          >{theme==='dark'?'☀️':'🌙'}</button>

          {/* Hamburger */}
          <button onClick={() => setOpen(o=>!o)}
            className="show-mobile"
            style={{ background:'none', border:'none', cursor:'pointer', padding:8, display:'flex', flexDirection:'column', gap:5 }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display:'block', width:22, height:2,
                background:'var(--text-1)', borderRadius:2,
                transition:'all var(--tr)',
                transform: open && i===0 ? 'rotate(45deg) translate(5px,5px)'
                         : open && i===1 ? 'scaleX(0)'
                         : open && i===2 ? 'rotate(-45deg) translate(5px,-5px)'
                         : 'none',
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div style={{
          position:'fixed', top:64, left:0, right:0, zIndex:899,
          background:'var(--bg-2)', borderBottom:'1px solid var(--border)',
          padding:'1rem 1.5rem', display:'flex', flexDirection:'column', gap:'.5rem',
        }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l.toLowerCase())}
              style={{
                fontFamily:'var(--font-b)', fontSize:'.9rem',
                color:'var(--text-2)', background:'none', border:'none',
                padding:'.6rem .5rem', borderRadius:'var(--r-sm)',
                cursor:'pointer', textAlign:'left', transition:'all var(--tr)',
              }}
              onMouseEnter={e => { e.target.style.color='var(--text-1)'; e.target.style.background='var(--border)'; }}
              onMouseLeave={e => { e.target.style.color='var(--text-2)'; e.target.style.background='none'; }}
            >{l}</button>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:900px){ .hide-mobile{display:none!important} }
        @media(min-width:901px){ .show-mobile{display:none!important} }
      `}</style>
    </>
  );
}
