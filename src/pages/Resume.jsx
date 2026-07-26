import { motion } from 'framer-motion';
import { education } from '../data/education';
import { experience } from '../data/experience';

const BG      = '#050b10';
const BG_CARD = '#0d1b24';
const TEAL    = '#14b8a6';
const WHITE   = '#f1f5f9';
const MUTED   = '#94a3b8';

const skillBars = [
  { name:'React / JavaScript', level:88 },
  { name:'Java / Spring Boot', level:82 },
  { name:'HTML5 / CSS3',       level:92 },
  { name:'MySQL / MongoDB',    level:80 },
  { name:'C++ / C# (.NET)',    level:72 },
];

function TimelineItem({ title, sub, period, items, last }) {
  return (
    <div style={{ display:'flex', gap:16, paddingBottom:last?0:32 }}>
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', flexShrink:0 }}>
        <div style={{ width:14, height:14, borderRadius:'50%', border:`2px solid ${TEAL}`,
          background:'transparent', flexShrink:0, marginTop:4, boxShadow:`0 0 8px rgba(20,184,166,0.5)` }}/>
        {!last && <div style={{ width:2, flex:1, background:'rgba(20,184,166,0.2)', marginTop:8 }}/>}
      </div>
      <div style={{ flex:1, paddingBottom:8 }}>
        <h4 style={{ color:WHITE, fontWeight:700, fontSize:17, fontFamily:'Poppins, sans-serif', marginBottom:4 }}>{title}</h4>
        {period && (
          <span style={{ display:'inline-block', padding:'2px 12px',
            background:'rgba(20,184,166,0.1)', border:'1px solid rgba(20,184,166,0.3)',
            borderRadius:4, color:TEAL, fontSize:12, fontFamily:'Inter, sans-serif', fontWeight:600, marginBottom:6 }}>
            {period}
          </span>
        )}
        {sub && <p style={{ color:MUTED, fontSize:14, fontStyle:'italic', fontFamily:'Inter, sans-serif', marginBottom:8 }}>{sub}</p>}
        {items && (
          <ul style={{ listStyle:'none', padding:0, margin:0 }}>
            {items.map((item, i) => (
              <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:8,
                color:MUTED, fontSize:14, fontFamily:'Inter, sans-serif', marginBottom:6 }}>
                <span style={{ color:TEAL, flexShrink:0, marginTop:2 }}>▸</span>{item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const sV = { hidden:{ opacity:0, y:40 }, visible:{ opacity:1, y:0, transition:{ duration:0.6 } } };

export default function Resume() {
  return (
    <div style={{ background:BG, minHeight:'100vh', paddingTop:90 }}>

      {/* Header */}
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
        style={{ textAlign:'center', padding:'60px 24px 36px' }}>
        <h1 style={{ color:WHITE, fontSize:'clamp(2.5rem,6vw,3.5rem)', fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:16 }}>
          Resume
        </h1>
        <div style={{ width:50, height:3, background:TEAL, margin:'0 auto 20px', borderRadius:2 }}/>
        <p style={{ color:MUTED, fontSize:16, fontFamily:'Inter, sans-serif', maxWidth:640, margin:'0 auto 28px', lineHeight:1.7 }}>
          A passionate Full Stack Developer with expertise in React, Java, and Spring Boot.
          Currently pursuing PG-DAC from CDAC Noida, building innovative web applications.
        </p>

        <div style={{ display:'flex', justifyContent:'center', alignItems:'center', gap:16, flexWrap:'wrap' }}>
          <a href="/resume.pdf" target="_blank" rel="noreferrer"
            style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'12px 30px', borderRadius:50,
              background:TEAL, color:'#050b10', fontWeight:700, fontSize:14, fontFamily:'Poppins, sans-serif',
              textDecoration:'none', boxShadow:`0 4px 20px rgba(20,184,166,0.4)`, transition:'all 0.3s' }}
            onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 28px rgba(20,184,166,0.55)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow=`0 4px 20px rgba(20,184,166,0.4)`; }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            View Resume Online
          </a>
          <a href="/resume.pdf" download="shreya_resume.pdf"
            style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'12px 30px', borderRadius:50,
              background:'transparent', color:TEAL, border:`2px solid ${TEAL}`, fontWeight:700, fontSize:14,
              fontFamily:'Poppins, sans-serif', textDecoration:'none', transition:'all 0.3s' }}
            onMouseEnter={e=>{ e.currentTarget.style.background='rgba(20,184,166,0.1)'; e.currentTarget.style.transform='translateY(-2px)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.transform='translateY(0)'; }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"/></svg>
            Download PDF
          </a>
        </div>
      </motion.div>

      {/* PDF Viewer */}
      <div style={{ maxWidth:1000, margin:'0 auto 60px', padding:'0 24px' }}>
        <motion.div variants={sV} initial="hidden" whileInView="visible" viewport={{ once:true }}
          style={{ background:BG_CARD, border:'1px solid rgba(20,184,166,0.25)', borderRadius:16, overflow:'hidden', boxShadow:'0 10px 40px rgba(0,0,0,0.8)' }}>
          <div style={{ background:'rgba(20,184,166,0.06)', padding:'14px 24px', borderBottom:'1px solid rgba(20,184,166,0.15)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ color:WHITE, fontWeight:700, fontSize:14, fontFamily:'Poppins, sans-serif' }}>📄 Shreya Mall - Resume Preview</span>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" style={{ color:TEAL, fontSize:13, fontWeight:700, textDecoration:'none' }}>Open Fullscreen ↗</a>
          </div>
          <iframe src="/resume.pdf" title="Shreya Mall Resume" style={{ width:'100%', height:'650px', border:'none' }}/>
        </motion.div>
      </div>

      {/* Education + Experience */}
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px 60px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:48 }}>
          <motion.div variants={sV} initial="hidden" whileInView="visible" viewport={{ once:true }}>
            <h2 style={{ color:WHITE, fontSize:22, fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:24, display:'flex', alignItems:'center', gap:12 }}>
              Education <span style={{ flex:1, height:2, background:'rgba(20,184,166,0.3)', display:'block', borderRadius:2, maxWidth:60 }}/>
            </h2>
            {education.map((edu, i) => (
              <TimelineItem key={edu.id} title={edu.degree} sub={`${edu.institution} — ${edu.grade}`}
                period={edu.period} items={[edu.description]} last={i===education.length-1}/>
            ))}
          </motion.div>

          <motion.div variants={sV} initial="hidden" whileInView="visible" viewport={{ once:true }} transition={{ delay:0.15 }}>
            <h2 style={{ color:WHITE, fontSize:22, fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:24, display:'flex', alignItems:'center', gap:12 }}>
              Professional Experience <span style={{ flex:1, height:2, background:'rgba(20,184,166,0.3)', display:'block', borderRadius:2, maxWidth:60 }}/>
            </h2>
            {experience.map((exp, i) => (
              <TimelineItem key={exp.id} title={exp.role} sub={`${exp.company}, ${exp.location}`}
                period={exp.period} items={exp.achievements} last={i===experience.length-1}/>
            ))}
          </motion.div>
        </div>

        {/* Skills */}
        <motion.div variants={sV} initial="hidden" whileInView="visible" viewport={{ once:true }} style={{ marginTop:60 }}>
          <h2 style={{ color:WHITE, fontSize:22, fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:32, display:'flex', alignItems:'center', gap:12 }}>
            Professional Skills <span style={{ flex:1, height:2, background:'rgba(20,184,166,0.3)', display:'block', borderRadius:2, maxWidth:60 }}/>
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:24 }}>
            {skillBars.map((skill, i) => (
              <motion.div key={skill.name} initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }} transition={{ delay:i*0.08 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                  <span style={{ color:WHITE, fontSize:14, fontFamily:'Inter, sans-serif', fontWeight:500 }}>{skill.name}</span>
                  <span style={{ color:TEAL, fontSize:13, fontFamily:'Inter, sans-serif', fontWeight:600 }}>{skill.level}%</span>
                </div>
                <div style={{ background:'rgba(20,184,166,0.1)', borderRadius:4, height:8, overflow:'hidden' }}>
                  <motion.div initial={{ width:0 }} whileInView={{ width:`${skill.level}%` }}
                    viewport={{ once:true }} transition={{ duration:1.2, delay:i*0.08, ease:'easeOut' }}
                    style={{ height:'100%', background:`linear-gradient(90deg, #0d9488, ${TEAL})`, borderRadius:4 }}/>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
