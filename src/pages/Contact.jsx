import { motion } from 'framer-motion';
import Contact from '../components/Contact';

const pv = { initial: { opacity: 0, y: 20 }, in: { opacity: 1, y: 0 }, out: { opacity: 0, y: -20 } };

export default function ContactPage() {
  return (
    <motion.div variants={pv} initial="initial" animate="in" exit="out" transition={{ duration: 0.4 }}>
      <div className="pt-20"><Contact /></div>
    </motion.div>
  );
}
