import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const TEAL = '#14b8a6';
const BG   = '#050b10';

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            background: BG,
          }}
        >
          {/* Subtle teal glow behind logo */}
          <div style={{
            position: 'absolute', width: 280, height: 280, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(20,184,166,0.15) 0%, transparent 70%)',
            filter: 'blur(40px)', pointerEvents: 'none',
          }}/>

          {/* Logo + text */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'backOut' }}
            style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}
          >
            {/* Logo box */}
            <div style={{ position: 'relative', width: 80, height: 80 }}>
              <div style={{
                width: 80, height: 80, borderRadius: 20, background: TEAL,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 0 40px rgba(20,184,166,0.6)`,
              }}>
                <span style={{ color: '#050b10', fontWeight: 800, fontSize: 32, fontFamily: 'Poppins, sans-serif' }}>S</span>
              </div>

              {/* Spinning ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute', inset: -4, borderRadius: 24,
                  border: '3px solid transparent',
                  borderTopColor: TEAL, borderRightColor: 'rgba(20,184,166,0.3)',
                }}
              />
            </div>

            {/* Name */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{ color: '#f1f5f9', fontWeight: 600, fontSize: 20, fontFamily: 'Poppins, sans-serif', letterSpacing: 1 }}
            >
              Shreya Mall
            </motion.p>

            {/* Loading bar */}
            <div style={{ width: 192, height: 3, background: 'rgba(20,184,166,0.15)', borderRadius: 9999, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.8, ease: 'easeInOut' }}
                style={{ height: '100%', background: `linear-gradient(90deg, #0d9488, ${TEAL}, #2dd4bf)`, borderRadius: 9999 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
