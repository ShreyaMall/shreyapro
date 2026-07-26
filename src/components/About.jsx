import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BG       = '#050b10';
const BG_CARD  = '#0d1b24';
const BG_ALT   = '#091520';
const TEAL     = '#14b8a6';
const WHITE    = '#f1f5f9';
const MUTED    = '#94a3b8';

const categories = [
  { title:'React Development',  desc:'Crafting pixel-perfect, highly interactive UIs with modern React patterns.',       icon:'⚛️' },
  { title:'Java Backend',       desc:'Scalable REST APIs and enterprise backends with Spring Boot and Spring Security.', icon:'☕' },
  { title:'Database Design',    desc:'Efficient schemas in MySQL and flexible document structures in MongoDB.',           icon:'🗄️' },
  { title:'Modern Tooling',     desc:'Version control, CI workflows and dev environments with Git, GitHub, and Vite.',   icon:'🛠️' },
];

const timelineMilestones = [
  { year:'2020 – 2024', title:'B.Tech – Information Technology',
    desc:'Built solid fundamentals at IMS Engineering College: DSA, DBMS, software engineering, networks.' },
  { year:'Jun – Aug 2023', title:'Data Analytics Training · Capgemini',
    desc:'Hands-on with Excel, SQL, and Power BI over a 3-month intensive training program.' },
  { year:'Aug 2025 – Feb 2026', title:'PG-DAC · CDAC Noida',
    desc:'Advanced computing specialisation: Java, Spring Boot, React, MySQL, MongoDB, C++, C#.' },
];

const interests = ['Java','Spring Boot','React.js','Web Development','Problem Solving','Data Analytics','Tech Blogging'];

const sV = { hidden:{ opacity:0, y:30 }, visible:{ opacity:1, y:0, transition:{ duration:0.6 } } };

export default function About() {
  return (
    <div style={{ background:BG, minHeight:'100vh', color:MUTED, fontFamily:'Inter, sans-serif' }}>

      {/* ── Header ── */}
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
        style={{ textAlign:'center', padding:'100px 24px 20px' }}>
        <h1 style={{ color:WHITE, fontSize:'clamp(2.5rem,6vw,3.5rem)', fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:12 }}>
          About <span style={{ color:TEAL }}>Me</span>
        </h1>
        <div style={{ width:50, height:3, background:TEAL, margin:'0 auto 20px', borderRadius:2 }}/>
        <p style={{ color:MUTED, fontSize:16, maxWidth:640, margin:'0 auto', lineHeight:1.7 }}>
          Passionate software developer with expertise in building full-stack web applications.
          Currently pursuing PG-DAC from CDAC Noida, specialising in Java, React, and Spring Boot.
        </p>
      </motion.div>

      {/* ── Two-column intro ── */}
      <div style={{ maxWidth:1140, margin:'0 auto', padding:'40px 24px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:40, alignItems:'start' }}>

          {/* Left */}
          <div>
            <span style={{ color:TEAL, fontWeight:700, fontSize:13, textTransform:'uppercase', letterSpacing:1, fontFamily:'Poppins, sans-serif' }}>
              A Little About Myself
            </span>
            <h3 style={{ color:WHITE, fontSize:24, fontWeight:700, fontFamily:'Poppins, sans-serif', marginTop:8, marginBottom:20, lineHeight:1.4 }}>
              Hi, I'm Shreya — a goal-oriented developer building high-quality web applications.
            </h3>
            <p style={{ lineHeight:1.75, marginBottom:16, color:MUTED }}>
              I thrive on turning complex problems into elegant solutions. My B.Tech IT foundation combined
              with intensive PG-DAC training gives me a strong grip on both frontend design patterns and
              solid backend architectures.
            </p>
            <p style={{ lineHeight:1.75, marginBottom:24, color:MUTED }}>
              Whether crafting React components or structuring Spring Boot APIs, my focus remains on clean,
              maintainable code and performance-driven results.
            </p>

            <div style={{ display:'flex', alignItems:'center', gap:24, flexWrap:'wrap' }}>
              <Link to="/projects"
                style={{ color:'#050b10', background:TEAL, padding:'12px 28px', borderRadius:50,
                  fontSize:14, fontWeight:700, fontFamily:'Poppins, sans-serif', textDecoration:'none',
                  transition:'all 0.3s', boxShadow:`0 4px 20px rgba(20,184,166,0.35)` }}
                onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 28px rgba(20,184,166,0.5)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow=`0 4px 20px rgba(20,184,166,0.35)`; }}>
                View My Work
              </Link>
              <a href="/resume.pdf" download
                style={{ color:TEAL, fontSize:14, fontWeight:700, fontFamily:'Poppins, sans-serif',
                  textDecoration:'none', borderBottom:`2px solid ${TEAL}`, paddingBottom:2, transition:'opacity 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.opacity='0.7'}
                onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
                Download Resume
              </a>
            </div>
          </div>

          {/* Right – 4 cards */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-4 sm:gap-5">
            {categories.map((cat, i) => (
              <motion.div key={cat.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay:i*0.1 }}
                style={{ background:BG_CARD, border:'1px solid rgba(20,184,166,0.15)',
                  borderRadius:12, padding:22, transition:'all 0.3s ease', cursor:'default' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor=TEAL; e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(20,184,166,0.15)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(20,184,166,0.15)'; e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'; }}>
                <div style={{ fontSize:26, marginBottom:12 }}>{cat.icon}</div>
                <h4 style={{ color:WHITE, fontSize:15, fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:8 }}>{cat.title}</h4>
                <p style={{ fontSize:13, lineHeight:1.5, color:MUTED }}>{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Timeline ── */}
      <div style={{ background:BG_ALT, borderTop:'1px solid rgba(20,184,166,0.1)', borderBottom:'1px solid rgba(20,184,166,0.1)', padding:'60px 24px' }}>
        <div style={{ maxWidth:1140, margin:'0 auto' }}>
          <h3 style={{ color:WHITE, fontSize:22, fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:32, textAlign:'center' }}>
            Academic &amp; Training Milestones
          </h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:30 }}>
            {timelineMilestones.map(ms => (
              <div key={ms.title} style={{ position:'relative', paddingLeft:24, borderLeft:`2px solid ${TEAL}` }}>
                <div style={{ width:12, height:12, borderRadius:'50%', background:TEAL,
                  position:'absolute', left:-7, top:4, boxShadow:`0 0 12px rgba(20,184,166,0.6)` }}/>
                <span style={{ fontSize:12, fontWeight:700, color:TEAL, fontFamily:'Poppins, sans-serif' }}>{ms.year}</span>
                <h4 style={{ color:WHITE, fontSize:16, fontWeight:700, fontFamily:'Poppins, sans-serif', marginTop:4, marginBottom:8 }}>{ms.title}</h4>
                <p style={{ fontSize:13, lineHeight:1.6, color:MUTED }}>{ms.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quote + Tags ── */}
      <div style={{ maxWidth:1140, margin:'0 auto', padding:'60px 24px', textAlign:'center' }}>
        <h3 style={{ color:WHITE, fontSize:19, fontWeight:500, fontFamily:'Poppins, sans-serif', maxWidth:800, margin:'0 auto 24px', lineHeight:1.6, fontStyle:'italic' }}>
          "Building clean, robust, and user-centric software solutions with clean code principles."
        </h3>
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:10 }}>
          {interests.map(tag => (
            <span key={tag} style={{ fontSize:12, fontWeight:600, fontFamily:'Poppins, sans-serif',
              background:'rgba(20,184,166,0.1)', color:TEAL,
              border:'1px solid rgba(20,184,166,0.3)', padding:'6px 18px', borderRadius:20 }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
