export default function FloatingBlobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Teal glow blobs for Black & Teal theme */}
      <div style={{
        position: 'absolute', width: 500, height: 500, top: -128, left: -128,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }}/>
      <div style={{
        position: 'absolute', width: 400, height: 400, top: '33%', right: -96,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(45,212,191,0.06) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }}/>
      <div style={{
        position: 'absolute', width: 350, height: 350, bottom: 0, left: '33%',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.07) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }}/>
      <div style={{
        position: 'absolute', width: 300, height: 300, bottom: 96, right: '25%',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(20,184,166,0.05) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }}/>
    </div>
  );
}
