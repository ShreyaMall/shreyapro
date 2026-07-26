import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const BG_NAV  = 'rgba(5,11,16,0.95)';
const TEAL    = '#14b8a6';
const WHITE   = '#f1f5f9';
const MUTED   = '#94a3b8';

const links = [
  { label:'Home',     to:'/' },
  { label:'About',   to:'/about' },
  { label:'Resume',  to:'/resume' },
  { label:'Projects',to:'/projects' },
  { label:'Contact', to:'/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive:true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <motion.nav initial={{ y:-80, opacity:0 }} animate={{ y:0, opacity:1 }}
        transition={{ duration:0.6, ease:'easeOut' }}
        style={{
          position:'fixed', top:0, left:0, right:0, zIndex:40,
          background: scrolled ? BG_NAV : 'rgba(5,11,16,0.8)',
          backdropFilter:'blur(16px)',
          borderBottom: scrolled ? '1px solid rgba(20,184,166,0.2)' : 'none',
          transition:'background 0.3s, border-color 0.3s',
        }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px',
          display:'flex', alignItems:'center', justifyContent:'space-between', height:68 }}>

          {/* Logo */}
          <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none' }}>
            <motion.div whileHover={{ scale:1.05 }} style={{
              width:38, height:38, borderRadius:10, background:TEAL,
              display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:`0 0 20px rgba(20,184,166,0.5)`,
            }}>
              <span style={{ color:'#050b10', fontWeight:800, fontSize:16, fontFamily:'Poppins, sans-serif' }}>S</span>
            </motion.div>
            <span style={{ color:WHITE, fontWeight:700, fontSize:18, fontFamily:'Poppins, sans-serif' }}>Shreya Mall</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex" style={{ alignItems:'center', gap:6, listStyle:'none', margin:0, padding:0 }}>
            {links.map(link => {
              const active = pathname === link.to;
              return (
                <li key={link.to}>
                  <Link to={link.to} style={{
                    display:'block', padding:'8px 18px', borderRadius:4, fontSize:15,
                    fontWeight: active ? 600 : 400, fontFamily:'Inter, sans-serif',
                    color: active ? TEAL : MUTED, textDecoration:'none', position:'relative',
                    transition:'color 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = TEAL}
                  onMouseLeave={e => e.currentTarget.style.color = active ? TEAL : MUTED}>
                    {link.label}
                    {active && (
                      <motion.span layoutId="nav-underline" style={{
                        position:'absolute', bottom:2, left:18, right:18,
                        height:2, background:TEAL, borderRadius:2,
                      }}/>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right */}
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div className="hidden lg:flex" style={{ alignItems:'center', gap:8 }}>
              {[
                { href:'https://github.com/ShreyaMall', label:'GitHub', d:'M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z' },
                { href:'https://linkedin.com/in/shreyamall2004', label:'LinkedIn', d:'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
              ].map(({ href, label, d }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  style={{ display:'flex', alignItems:'center', justifyContent:'center', width:32, height:32, borderRadius:'50%', color:MUTED, textDecoration:'none', transition:'color 0.2s, transform 0.2s' }}
                  onMouseEnter={e=>{ e.currentTarget.style.color=TEAL; e.currentTarget.style.transform='translateY(-1px)'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.color=MUTED; e.currentTarget.style.transform='translateY(0)'; }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d={d}/></svg>
                </a>
              ))}
              <a href="mailto:shreyamall989@gmail.com" aria-label="Email"
                style={{ display:'flex', alignItems:'center', justifyContent:'center', width:32, height:32, borderRadius:'50%', color:MUTED, textDecoration:'none', transition:'color 0.2s, transform 0.2s' }}
                onMouseEnter={e=>{ e.currentTarget.style.color=TEAL; e.currentTarget.style.transform='translateY(-1px)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.color=MUTED; e.currentTarget.style.transform='translateY(0)'; }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </a>
            </div>

            <button className="lg:hidden" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu"
              style={{ padding:6, background:'transparent', border:'1px solid rgba(20,184,166,0.3)', borderRadius:6, color:TEAL, cursor:'pointer' }}>
              {menuOpen ? <FiX size={20}/> : <FiMenu size={20}/>}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div key="mob" initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-20 }} transition={{ duration:0.25 }}
            style={{ position:'fixed', top:68, left:0, right:0, zIndex:30,
              background:'rgba(5,11,16,0.98)', backdropFilter:'blur(16px)',
              borderBottom:'1px solid rgba(20,184,166,0.2)' }}>
            <ul style={{ display:'flex', flexDirection:'column', padding:16, gap:4, listStyle:'none', margin:0 }}>
              {links.map((link, i) => {
                const active = pathname === link.to;
                return (
                  <motion.li key={link.to} initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.04 }}>
                    <Link to={link.to} style={{
                      display:'block', padding:'10px 16px', borderRadius:6, fontSize:15,
                      fontWeight: active ? 600 : 400, fontFamily:'Inter, sans-serif',
                      color: active ? TEAL : MUTED, textDecoration:'none',
                      background: active ? 'rgba(20,184,166,0.1)' : 'transparent',
                    }}>{link.label}</Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
