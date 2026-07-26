import { motion } from 'framer-motion';
import Projects from '../components/Projects';

const pv = { initial: { opacity: 0, y: 20 }, in: { opacity: 1, y: 0 }, out: { opacity: 0, y: -20 } };

export default function ProjectsPage() {
  return (
    <motion.div variants={pv} initial="initial" animate="in" exit="out" transition={{ duration: 0.4 }}>
      <div className="pt-20"><Projects /></div>
    </motion.div>
  );
}
