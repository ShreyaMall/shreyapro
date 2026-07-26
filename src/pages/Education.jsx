import { motion } from 'framer-motion';
import EducationTimeline from '../components/EducationTimeline';

const pv = { initial: { opacity: 0, y: 20 }, in: { opacity: 1, y: 0 }, out: { opacity: 0, y: -20 } };

export default function EducationPage() {
  return (
    <motion.div variants={pv} initial="initial" animate="in" exit="out" transition={{ duration: 0.4 }}>
      <div className="pt-20"><EducationTimeline /></div>
    </motion.div>
  );
}
