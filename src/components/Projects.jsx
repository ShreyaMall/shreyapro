import { motion } from 'framer-motion';
import { projects } from '../data/projects';

const BG      = '#050b10';
const BG_CARD = '#0d1b24';
const TEAL    = '#14b8a6';
const WHITE   = '#f1f5f9';
const MUTED   = '#94a3b8';

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }} transition={{ duration:0.6, delay:index*0.1 }}
      whileHover={{ y:-6 }}
      style={{ background:BG_CARD, border:'1px solid rgba(20,184,166,0.15)', borderRadius:14,
        overflow:'hidden', transition:'all 0.3s ease' }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor=TEAL; e.currentTarget.style.boxShadow='0 12px 36px rgba(20,184,166,0.15)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(20,184,166,0.15)'; e.currentTarget.style.boxShadow='none'; }}>

      {/* Banner */}
      <div className={`h-36 sm:h-44 bg-gradient-to-br ${project.color} relative flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-black/40"/>
        <div className="relative z-10 text-center space-y-2">
          <span className="text-5xl sm:text-6xl">{project.emoji}</span>
          <p className="text-white/90 font-semibold text-sm" style={{ fontFamily:'Poppins, sans-serif' }}>{project.title}</p>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding:'20px' }} className="sm:p-6">
        <h3 style={{ color:WHITE, fontWeight:700, fontSize:17, fontFamily:'Poppins, sans-serif', marginBottom:8 }}>{project.title}</h3>
        <p style={{ color:MUTED, fontSize:14, lineHeight:1.6, marginBottom:16, fontFamily:'Inter, sans-serif',
          display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginBottom:18 }}>
          {project.tags.map(tag => (
            <span key={tag} style={{ fontSize:11, fontWeight:600, padding:'3px 10px', borderRadius:20,
              fontFamily:'Poppins, sans-serif', background:'rgba(20,184,166,0.1)', color:TEAL,
              border:'1px solid rgba(20,184,166,0.3)' }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
          <a href={project.github} target="_blank" rel="noreferrer"
            style={{ flex:'1 1 120px', display:'flex', alignItems:'center', justifyContent:'center', gap:6,
              padding:'10px', borderRadius:6, border:`1px solid ${TEAL}`, color:TEAL,
              fontSize:13, fontWeight:600, fontFamily:'Poppins, sans-serif', textDecoration:'none', transition:'all 0.2s' }}
            onMouseEnter={e=>{ e.currentTarget.style.background='rgba(20,184,166,0.1)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
          <a href={project.live} target="_blank" rel="noreferrer"
            style={{ flex:'1 1 120px', display:'flex', alignItems:'center', justifyContent:'center', gap:6,
              padding:'10px', borderRadius:6, background:TEAL, color:'#050b10',
              fontSize:13, fontWeight:700, fontFamily:'Poppins, sans-serif', textDecoration:'none',
              boxShadow:`0 4px 14px rgba(20,184,166,0.35)`, transition:'all 0.2s' }}
            onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-1px)'; e.currentTarget.style.boxShadow='0 6px 20px rgba(20,184,166,0.5)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow=`0 4px 14px rgba(20,184,166,0.35)`; }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section style={{ background:BG, minHeight:'100vh', padding:'80px 16px 60px' }}
      className="sm:px-6 lg:px-8">
      <div style={{ maxWidth:1280, margin:'0 auto' }}>
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.6 }}
          style={{ textAlign:'center', marginBottom:48 }}>
          <h1 style={{ color:WHITE, fontSize:'clamp(2rem,6vw,3.5rem)', fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:16 }}>
            Featured <span style={{ color:TEAL }}>Projects</span>
          </h1>
          <div style={{ width:50, height:3, background:TEAL, margin:'0 auto 16px', borderRadius:2 }}/>
          <p style={{ color:MUTED, fontSize:16, maxWidth:560, margin:'0 auto', lineHeight:1.7, fontFamily:'Inter, sans-serif' }}>
            A selection of projects that showcase my skills and creativity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-7">
          {projects.map((project, i) => <ProjectCard key={project.id} project={project} index={i}/>)}
        </div>
      </div>
    </section>
  );
}
