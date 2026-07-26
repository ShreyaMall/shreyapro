import { motion } from 'framer-motion';
import Skills from '../components/Skills';

const pv = { initial: { opacity: 0, y: 20 }, in: { opacity: 1, y: 0 }, out: { opacity: 0, y: -20 } };

export default function SkillsPage() {
  return (
    <motion.div variants={pv} initial="initial" animate="in" exit="out" transition={{ duration: 0.4 }}>
      <div className="pt-20"><Skills /></div>
    </motion.div>
  );
}
