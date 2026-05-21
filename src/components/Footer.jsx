/* Footer.jsx */
import { personal } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const handleEmailClick = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personal.email);
    alert(`Email copied: ${personal.email}`);
  };

  return (
    <footer style={{ borderTop:'1px solid var(--border)', padding:'2.5rem 2rem' }}>
      <div style={{
        maxWidth:1200, margin:'0 auto',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        flexWrap:'wrap', gap:'1.5rem',
      }}>
        <p style={{ fontSize:'.85rem', color:'var(--text-muted)' }}>
          © {year} Koteswararao Nandikolu · All rights reserved
        </p>

        <div style={{ display:'flex', gap:'.5rem' }}>
          {[
            { icon:'💼', href: personal.linkedin, label:'LinkedIn' },
            { icon:'💻', href: personal.github,   label:'GitHub'   },
            { icon:'✉️', href:'#', label:'Email', isEmail: true },
          ].map(s => (
            <a key={s.label} href={s.href} 
              onClick={s.isEmail ? handleEmailClick : undefined}
              target={s.isEmail ? undefined : "_blank"} 
              rel={s.isEmail ? undefined : "noreferrer"}
              className="social-icon" style={{ width:36, height:36, fontSize:'1rem' }}
              title={s.label}>{s.icon}</a>
          ))}
        </div>

        <p style={{ fontSize:'.82rem', color:'var(--text-muted)' }}>
          Built with <span style={{ color:'var(--accent-1)' }}>React</span> &amp; <span style={{ color:'var(--accent-1)' }}>CSS</span>
        </p>
      </div>
    </footer>
  );
}
