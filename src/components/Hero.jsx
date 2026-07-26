import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-router-dom';

/* ── Black & Teal Blue Palette ── */
const BG       = '#050b10';
const BG_CARD  = '#0d1b24';
const TEAL     = '#14b8a6';
const TEAL_LT  = '#2dd4bf';
const WHITE    = '#f1f5f9';
const MUTED    = '#94a3b8';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: `radial-gradient(ellipse at top left, #0d2030 0%, ${BG} 60%)` }}>

      {/* Teal glow accent */}
      <div className="absolute top-1/3 right-1/4 w-[480px] h-[480px] rounded-full pointer-events-none filter blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 70%)' }}/>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT ── */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-6">

            <motion.div variants={itemVariants} className="flex items-center gap-2">
              <span className="h-[2px] w-10" style={{ background: TEAL }}/>
              <span style={{ color: TEAL, fontFamily: 'Poppins, sans-serif', fontSize: 16, fontWeight: 600 }}>
                Hello &amp; Welcome
              </span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              style={{ fontFamily: 'Poppins, sans-serif', color: WHITE }}>
              Hello, I'm <span style={{ color: TEAL }}>Shreya Mall</span>
            </motion.h1>

            <motion.div variants={itemVariants} className="flex items-center gap-2 text-lg md:text-xl font-medium"
              style={{ color: MUTED, fontFamily: 'Inter, sans-serif' }}>
              <span>I'm a</span>
              <span style={{ color: TEAL_LT, fontWeight: 700 }}>
                <TypeAnimation
                  sequence={['React Developer',2000,'Java Developer',2000,'Spring Boot Developer',2000,'Full Stack Developer',2000]}
                  repeat={Infinity} speed={50}/>
              </span>
            </motion.div>

            <motion.p variants={itemVariants} className="text-base md:text-lg leading-relaxed max-w-xl"
              style={{ color: MUTED, fontFamily: 'Inter, sans-serif' }}>
              I build beautiful, responsive and user-friendly web applications using
              React, JavaScript, Java, Spring Boot and modern web technologies.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <Link to="/projects" style={{
                display:'inline-flex', alignItems:'center', gap:8, padding:'12px 32px', borderRadius:50,
                background: TEAL, color:'#050b10', fontWeight:700, fontSize:15, fontFamily:'Poppins, sans-serif',
                textDecoration:'none', transition:'all 0.3s ease', boxShadow:`0 4px 20px rgba(20,184,166,0.4)`}}>
                View My Work
              </Link>
              <Link to="/contact" style={{
                display:'inline-flex', alignItems:'center', gap:8, padding:'12px 32px', borderRadius:50,
                background:'transparent', color:TEAL, fontWeight:700, fontSize:15, fontFamily:'Poppins, sans-serif',
                textDecoration:'none', border:`2px solid ${TEAL}`, transition:'all 0.3s ease'}}>
                Get In Touch
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-5 pt-3">
              <span style={{ color: MUTED, fontSize:14, fontFamily:'Inter, sans-serif' }}>Follow me:</span>
              {[
                { href:'https://github.com/ShreyaMall', icon:'github', label:'GitHub' },
                { href:'https://linkedin.com/in/shreyamall2004', icon:'linkedin', label:'LinkedIn' },
                { href:'mailto:shreyamall989@gmail.com', icon:'mail', label:'Email' },
              ].map(({ href, icon, label }) => (
                <a key={icon} href={href} target={href.startsWith('http')?'_blank':undefined}
                  rel="noreferrer" aria-label={label}
                  style={{ display:'flex', alignItems:'center', justifyContent:'center', width:38, height:38,
                    borderRadius:'50%', border:`1px solid rgba(20,184,166,0.4)`, color:TEAL,
                    transition:'all 0.3s ease', textDecoration:'none' }}
                  onMouseEnter={e=>{ e.currentTarget.style.background=TEAL; e.currentTarget.style.color='#050b10'; e.currentTarget.style.transform='translateY(-2px)'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.color=TEAL; e.currentTarget.style.transform='translateY(0)'; }}>
                  {icon==='github' && <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>}
                  {icon==='linkedin' && <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>}
                  {icon==='mail' && <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Photo ── */}
          <motion.div initial={{ opacity:0, x:60 }} animate={{ opacity:1, x:0 }}
            transition={{ duration:0.8, ease:'easeOut', delay:0.3 }}
            className="relative flex justify-center lg:justify-end">
            <div className="relative w-80 h-80 md:w-96 md:h-96">

              <div className="w-full h-full rounded-2xl overflow-hidden"
                style={{ border:`2px solid rgba(20,184,166,0.5)`, boxShadow:`0 0 40px rgba(20,184,166,0.2)` }}>
                <img src="/shreya.png" alt="Shreya Mall – Full Stack Developer"
                  className="w-full h-full object-cover"/>
              </div>

              {/* Floating badges */}
              {[
                { label:'Design', delay:0, pos:'-top-4 -right-4', icon:<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> },
                { label:'Code',   delay:0.5, pos:'-left-6 top-1/2 -translate-y-1/2', icon:<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg> },
                { label:'Ideas',  delay:1,   pos:'-bottom-4 -right-4', icon:<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg> },
              ].map(b => (
                <motion.div key={b.label} animate={{ y:[0,-8,0] }}
                  transition={{ duration:3+b.delay, repeat:Infinity, ease:'easeInOut', delay:b.delay }}
                  className={`absolute ${b.pos} flex items-center gap-2`}
                  style={{ padding:'8px 14px', background:'rgba(13,27,36,0.95)', border:'1px solid rgba(20,184,166,0.4)',
                    borderRadius:10, backdropFilter:'blur(10px)', boxShadow:'0 4px 16px rgba(0,0,0,0.5)',
                    whiteSpace:'nowrap', color:TEAL }}>
                  {b.icon}
                  <span style={{ color:WHITE, fontSize:13, fontWeight:600, fontFamily:'Poppins, sans-serif' }}>{b.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
