/* Hero.jsx — animated hero with typing effect, profile pic, floating chips */
import { useEffect, useState } from 'react';
import { personal } from '../data/portfolioData';

/* ── Typed text hook ── */
function useTyped(words, speed=90, pause=1600) {
  const [display,  setDisplay]  = useState('');
  const [wordIdx,  setWordIdx]  = useState(0);
  const [charIdx,  setCharIdx]  = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const delay   = deleting ? speed/2 : speed;
    const t = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx+1)); setCharIdx(c=>c+1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), pause);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx-1)); setCharIdx(c=>c-1);
      } else {
        setDeleting(false); setWordIdx(w=>(w+1)%words.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

export default function Hero() {
  const typed = useTyped(personal.roles);

  const handleEmailClick = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personal.email);
    alert(`Email copied: ${personal.email}`);
  };

  return (
    <section id="home" style={{ minHeight:'100vh', display:'flex', alignItems:'center', padding:'8rem 2rem 4rem', position:'relative', overflow:'hidden' }}>

      {/* Background blobs + grid */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:0 }}>
        {/* dot grid */}
        <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(circle, var(--border) 1px, transparent 1px)', backgroundSize:'40px 40px', opacity:.6 }} />
        {/* blobs */}
        {[
          { w:500, h:500, bg:'var(--accent-1)', top:'-100px', right:'-100px', delay:'0s'  },
          { w:350, h:350, bg:'var(--accent-2)', bottom:0,     left:'-80px',   delay:'-3s' },
          { w:250, h:250, bg:'var(--accent-3)', top:'40%',    right:'20%',    delay:'-6s' },
        ].map((b,i) => (
          <div key={i} style={{
            position:'absolute', borderRadius:'50%', filter:'blur(80px)', opacity:.3,
            width:b.w, height:b.h, background:b.bg,
            top:b.top, right:b.right, bottom:b.bottom, left:b.left,
            animation:`blobFloat 8s ease-in-out ${b.delay} infinite`,
          }} />
        ))}
      </div>

      {/* Content grid */}
      <div style={{
        position:'relative', zIndex:1, maxWidth:1200, margin:'0 auto', width:'100%',
        display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center',
      }} className="hero-grid">

        {/* ── Left ── */}
        <div>
          {/* Badge */}
          <div style={{
            display:'inline-flex', alignItems:'center', gap:'.5rem',
            fontSize:'.78rem', fontWeight:500, letterSpacing:'.08em', textTransform:'uppercase',
            color:'var(--accent-3)', background:'rgba(67,232,216,.08)',
            border:'1px solid rgba(67,232,216,.2)', borderRadius:100,
            padding:'.35rem .85rem', marginBottom:'1.5rem',
          }}>
            <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--accent-3)', animation:'pulseDot 2s ease-in-out infinite' }} />
            Open to Opportunities
          </div>

          {/* Name */}
          <h1 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(2.4rem,5vw,3.8rem)', fontWeight:800, letterSpacing:'-2px', lineHeight:1.05, marginBottom:'.5rem' }}>
            Hi, I'm{' '}
            <span className="grad-text">Koteswararao<br/>Nandikolu</span>
          </h1>

          {/* Typing */}
          <div style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.1rem,2.2vw,1.6rem)', fontWeight:600, color:'var(--text-2)', marginBottom:'1.5rem', display:'flex', alignItems:'center', gap:'.4rem', height:'2.2rem' }}>
            <span style={{ color:'var(--text-muted)' }}>I'm a </span>
            <span style={{ color:'var(--text-1)' }}>{typed}</span>
            <span style={{ display:'inline-block', width:3, height:'1.3em', background:'var(--accent-1)', borderRadius:2, animation:'blink 1s step-end infinite' }} />
          </div>

          {/* Desc */}
          <p style={{ fontSize:'1.05rem', lineHeight:1.75, color:'var(--text-2)', maxWidth:480, marginBottom:'2.5rem' }}>
            Computer Science student passionate about building impactful software solutions.
            Turning ideas into elegant, production-ready applications.
          </p>

          {/* Buttons */}
          <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap', marginBottom:'2.5rem' }}>
            <button type="button" onClick={handleEmailClick} className="btn-primary">📩 Contact Me</button>
            <a href="/Koteswararao_Resume.pdf" download className="btn-outline">⬇ Download CV</a>
          </div>

          {/* Socials */}
          <div style={{ display:'flex', gap:'.75rem' }}>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="social-icon" title="LinkedIn">💼</a>
            <a href={personal.github}   target="_blank" rel="noreferrer" className="social-icon" title="GitHub">💻</a>
            <button type="button" onClick={handleEmailClick} className="social-icon" title="Email">✉️</button>
          </div>
        </div>

        {/* ── Right: Avatar ── */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
          <div style={{ position:'relative', width:300, height:300 }}>
            {/* Spinning rings */}
            <div style={{
              position:'absolute', inset:-14, borderRadius:'50%',
              border:'1.5px dashed var(--accent-1)', opacity:.35,
              animation:'spin 20s linear infinite',
            }} />
            <div style={{
              position:'absolute', inset:-30, borderRadius:'50%',
              border:'1.5px dashed var(--accent-2)', opacity:.25,
              animation:'spin 15s linear infinite reverse',
            }} />

            {/* Profile picture or initials fallback */}
            <div style={{
              width:'100%', height:'100%', borderRadius:'50%',
              background: personal.profilePic ? 'transparent' : 'var(--grad)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily:'var(--font-d)', fontSize:'5rem', fontWeight:800,
              color:'white', letterSpacing:'-4px',
              boxShadow:'0 0 80px rgba(124,106,247,.4)',
              overflow:'hidden', position:'relative',
            }}>
              {personal.profilePic
                ? <img src={personal.profilePic} alt="Koteswararao Nandikolu"
                    style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'top' }} />
                : 'KN'
              }
              {/* Shine overlay */}
              <div style={{
                position:'absolute', inset:0,
                background:'radial-gradient(circle at 30% 30%, rgba(255,255,255,.15), transparent 60%)',
                pointerEvents:'none',
              }} />
            </div>

            {/* Floating chips */}
            {[
              { label:'☕ Java',        style:{ top:'-8px',   right:'-40px' }, delay:'0s'    },
              { label:'🍃 Spring Boot', style:{ bottom:'40px',right:'-60px' }, delay:'-1.5s' },
              { label:'⚛️ React',       style:{ top:'60px',   left:'-70px'  }, delay:'-2.5s' },
              { label:'🗄️ SQL',         style:{ bottom:'10px',left:'-30px'  }, delay:'-3.5s' },
            ].map((c,i) => (
              <div key={i} style={{
                position:'absolute', ...c.style,
                background:'var(--bg-card)', border:'1px solid var(--border)',
                borderRadius:100, padding:'.4rem .85rem',
                fontSize:'.78rem', fontWeight:500, color:'var(--text-1)',
                backdropFilter:'blur(10px)', whiteSpace:'nowrap',
                boxShadow:'0 4px 16px rgba(0,0,0,.2)',
                animation:`chipFloat 4s ease-in-out ${c.delay} infinite`,
              }}>{c.label}</div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes blobFloat { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(20px,-20px) scale(1.05)} 66%{transform:translate(-15px,15px) scale(.95)} }
        @keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
        @keyframes chipFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }
        @media(max-width:900px){
          .hero-grid { grid-template-columns:1fr!important; text-align:center; gap:2.5rem!important; }
          .hero-grid > div:last-child { order:-1; }
        }
      `}</style>
    </section>
  );
}
