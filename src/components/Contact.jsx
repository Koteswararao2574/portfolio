/* Contact.jsx — contact info + form */
import { useState } from 'react';
import { personal } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm]   = useState({ name:'', email:'', message:'' });
  const [sent, setSent]   = useState(false);
  const [error, setError] = useState('');

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleEmailClick = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personal.email);
    alert(`Email copied: ${personal.email}`);
  };

  const submit = (e) => {
    if (e?.preventDefault) e.preventDefault();
    if (!form.name || !form.email || !form.message) { setError('Please fill all fields.'); return; }
    setError('');

    const subject = `Portfolio contact from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(personal.email).catch(() => {});
    }

    setSent(true);
    setForm({ name:'', email:'', message:'' });
    setTimeout(() => setSent(false), 4000);
  };

  const contactItems = [
    { icon:'✉️', label:'Email',    value: personal.email,    href:'#', isEmail: true },
    { icon:'📱', label:'Phone',    value: personal.phone,    href:`tel:${personal.phone}` },
    { icon:'💼', label:'LinkedIn', value:'linkedin.com/in/koteswararao', href: personal.linkedin },
    { icon:'🐙', label:'GitHub',   value:'github.com/koteswararao',      href: personal.github  },
  ];

  return (
    <section id="contact" style={{ padding:'6rem 2rem', maxWidth:1200, margin:'0 auto' }}>
      <div className="reveal">
        <div className="section-label">Get in Touch</div>
        <h2 style={{ fontFamily:'var(--font-d)', fontSize:'clamp(1.8rem,3.5vw,2.75rem)', fontWeight:800, letterSpacing:'-1.5px', marginBottom:'1rem' }}>Contact Me</h2>
        <p style={{ fontSize:'1.05rem', color:'var(--text-2)', maxWidth:540, lineHeight:1.7, marginBottom:'3.5rem' }}>Open to internships, collaborations, and entry-level opportunities.</p>
      </div>

      <div className="reveal" style={{ display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:'3rem' }} data-contact-grid>

        {/* ── Left ── */}
        <div>
          <h3 style={{ fontFamily:'var(--font-d)', fontSize:'1.5rem', fontWeight:800, marginBottom:'.75rem' }}>
            Let's build something{' '}
            <span className="grad-text">together.</span>
          </h3>
          <p style={{ color:'var(--text-2)', lineHeight:1.7, marginBottom:'2rem' }}>
            I'm actively seeking internships and entry-level software developer roles. Feel free to reach out!
          </p>
          {contactItems.map(c => (
            <a key={c.label} href={c.href} onClick={c.isEmail ? handleEmailClick : undefined} target={c.isEmail ? undefined : (c.href.startsWith('http')?'_blank':undefined)} rel={c.isEmail ? undefined : "noreferrer"}
              style={{
                display:'flex', alignItems:'center', gap:'1rem',
                marginBottom:'1rem', padding:'.75rem 1rem',
                background:'var(--bg-card)', border:'1px solid var(--border)',
                borderRadius:'var(--r)', textDecoration:'none', color:'var(--text-1)',
                transition:'all var(--tr)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent-1)'; e.currentTarget.style.transform='translateX(4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)';   e.currentTarget.style.transform='translateX(0)'; }}
            >
              <div style={{ width:40, height:40, borderRadius:'var(--r-sm)', background:'var(--glow-1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', flexShrink:0 }}>{c.icon}</div>
              <div>
                <div style={{ fontSize:'.75rem', color:'var(--text-muted)' }}>{c.label}</div>
                <div style={{ fontSize:'.9rem', fontWeight:500 }}>{c.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* ── Form ── */}
        <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)', padding:'2rem' }}>
          {['name','email'].map(field => (
            <div key={field} style={{ marginBottom:'1.25rem' }}>
              <label style={{ display:'block', fontSize:'.82rem', fontWeight:500, color:'var(--text-2)', marginBottom:'.5rem', textTransform:'capitalize' }}>{field}</label>
              <input className="form-input" name={field} value={form[field]} onChange={handle}
                placeholder={field==='name'?'John Doe':'john@company.com'} />
            </div>
          ))}
          <div style={{ marginBottom:'1.25rem' }}>
            <label style={{ display:'block', fontSize:'.82rem', fontWeight:500, color:'var(--text-2)', marginBottom:'.5rem' }}>Message</label>
            <textarea className="form-textarea" name="message" value={form.message} onChange={handle}
              placeholder="Hi Koteswararao, I'd like to discuss..." style={{ height:130 }} />
          </div>
          {error && <p style={{ fontSize:'.85rem', color:'#f87171', marginBottom:'1rem' }}>{error}</p>}
          <button type="button" className="btn-primary" style={{ width:'100%', justifyContent:'center' }} onClick={submit}>
            {sent ? '✅ Message Sent!' : '🚀 Send Message'}
          </button>
        </div>
      </div>

      <style>{`@media(max-width:900px){[data-contact-grid]{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
