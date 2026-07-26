import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const BG      = '#050b10';
const BG_CARD = '#0d1b24';
const TEAL    = '#14b8a6';
const WHITE   = '#f1f5f9';
const MUTED   = '#94a3b8';
const INPUT_BG = '#091520';

const contactInfo = [
  { icon:<FiMail/>, label:'Email',    value:'shreyamall989@gmail.com', href:'mailto:shreyamall989@gmail.com' },
  { icon:<FiPhone/>, label:'Phone',   value:'+91 63920 12985',         href:'tel:+916392012985' },
  { icon:<FiMapPin/>, label:'Location', value:'Noida, Uttar Pradesh, India', href:'#' },
];

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.sendForm('YOUR_SERVICE_ID','YOUR_TEMPLATE_ID',formRef.current,'YOUR_PUBLIC_KEY');
      toast.success("Message sent successfully! I'll get back to you soon. 🎉");
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch {
      toast.error('Failed to send message. Please try again or email me directly.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width:'100%', padding:'12px 16px', background:INPUT_BG,
    border:'1px solid rgba(20,184,166,0.25)', borderRadius:8,
    color:WHITE, fontSize:14, outline:'none', fontFamily:'Inter, sans-serif',
    transition:'border-color 0.2s',
  };

  return (
    <section style={{ background:BG, minHeight:'100vh', padding:'80px 16px 60px' }}
      className="sm:px-6 lg:px-8">
      <div style={{ maxWidth:1280, margin:'0 auto' }}>

        {/* Header */}
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
          style={{ textAlign:'center', marginBottom:60 }}>
          <h1 style={{ color:WHITE, fontSize:'clamp(2.5rem,6vw,3.5rem)', fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:16 }}>
            Get In <span style={{ color:TEAL }}>Touch</span>
          </h1>
          <div style={{ width:50, height:3, background:TEAL, margin:'0 auto 16px', borderRadius:2 }}/>
          <p style={{ color:MUTED, fontSize:16, maxWidth:560, margin:'0 auto', lineHeight:1.7, fontFamily:'Inter, sans-serif' }}>
            Have a project in mind? Let's build something amazing together!
          </p>
        </motion.div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:40, alignItems:'start' }}>

          {/* Contact cards */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            {contactInfo.map((info) => (
              <a key={info.label} href={info.href}
                style={{ display:'flex', alignItems:'center', gap:16, padding:20,
                  background:BG_CARD, border:'1px solid rgba(20,184,166,0.15)', borderRadius:12,
                  textDecoration:'none', transition:'all 0.3s ease' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor=TEAL; e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow=`0 8px 24px rgba(20,184,166,0.15)`; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(20,184,166,0.15)'; e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'; }}>
                <div style={{ width:44, height:44, borderRadius:10, background:TEAL, color:'#050b10',
                  display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  {info.icon}
                </div>
                <div>
                  <p style={{ fontSize:12, color:TEAL, fontWeight:700, textTransform:'uppercase', letterSpacing:0.5, margin:0, fontFamily:'Poppins, sans-serif' }}>{info.label}</p>
                  <p style={{ color:WHITE, fontSize:15, fontWeight:600, margin:'4px 0 0', fontFamily:'Inter, sans-serif' }}>{info.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Form */}
          <div style={{ background:BG_CARD, border:'1px solid rgba(20,184,166,0.15)', borderRadius:16 }}
            className="p-5 sm:p-8">
            <h3 style={{ color:WHITE, fontSize:22, fontWeight:700, fontFamily:'Poppins, sans-serif', marginBottom:24 }}>
              Send me a message
            </h3>

            <form ref={formRef} onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:20 }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label style={{ display:'block', fontSize:12, color:TEAL, marginBottom:6, fontWeight:600, fontFamily:'Poppins, sans-serif' }}>Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Shreya Mall" style={inputStyle}
                    onFocus={e=>e.currentTarget.style.borderColor=TEAL} onBlur={e=>e.currentTarget.style.borderColor='rgba(20,184,166,0.25)'}/>
                </div>
                <div>
                  <label style={{ display:'block', fontSize:12, color:TEAL, marginBottom:6, fontWeight:600, fontFamily:'Poppins, sans-serif' }}>Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" style={inputStyle}
                    onFocus={e=>e.currentTarget.style.borderColor=TEAL} onBlur={e=>e.currentTarget.style.borderColor='rgba(20,184,166,0.25)'}/>
                </div>
              </div>

              <div>
                <label style={{ display:'block', fontSize:12, color:TEAL, marginBottom:6, fontWeight:600, fontFamily:'Poppins, sans-serif' }}>Subject</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Project Inquiry" style={inputStyle}
                  onFocus={e=>e.currentTarget.style.borderColor=TEAL} onBlur={e=>e.currentTarget.style.borderColor='rgba(20,184,166,0.25)'}/>
              </div>

              <div>
                <label style={{ display:'block', fontSize:12, color:TEAL, marginBottom:6, fontWeight:600, fontFamily:'Poppins, sans-serif' }}>Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Your message..."
                  style={{ ...inputStyle, resize:'none' }}
                  onFocus={e=>e.currentTarget.style.borderColor=TEAL} onBlur={e=>e.currentTarget.style.borderColor='rgba(20,184,166,0.25)'}/>
              </div>

              <button type="submit" disabled={loading}
                style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                  padding:'14px 28px', borderRadius:50, background:TEAL, color:'#050b10',
                  fontWeight:700, fontSize:14, fontFamily:'Poppins, sans-serif', border:'none',
                  cursor:'pointer', boxShadow:`0 4px 20px rgba(20,184,166,0.4)`, transition:'all 0.3s ease' }}
                onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 28px rgba(20,184,166,0.55)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow=`0 4px 20px rgba(20,184,166,0.4)`; }}>
                <FiSend size={16}/>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
