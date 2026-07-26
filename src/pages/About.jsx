import { motion } from 'framer-motion';
import About from '../components/About';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in:      { opacity: 1,  y: 0 },
  out:     { opacity: 0,  y: -20 },
};

export default function AboutPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="in" exit="out" transition={{ duration: 0.4 }}>
      <div className="pt-20">
        <About />
      </div>
    </motion.div>
  );
}
