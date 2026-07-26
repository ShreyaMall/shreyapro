import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Services from '../components/Services';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in:      { opacity: 1,  y: 0 },
  out:     { opacity: 0,  y: -20 },
};

export default function Home() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="in"
      exit="out"
      transition={{ duration: 0.4 }}
    >
      <Hero />
    </motion.div>
  );
}
