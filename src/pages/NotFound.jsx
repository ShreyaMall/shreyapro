import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20"
    >
      {/* Blobs */}
      <div className="blob bg-primary-300 w-72 h-72 -top-10 -left-20 absolute" />
      <div className="blob bg-pink-accent w-56 h-56 bottom-10 right-0 absolute animation-delay-4000" />

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="text-9xl mb-6"
      >
        🚫
      </motion.div>

      <motion.h1
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="text-8xl font-bold font-poppins gradient-text mb-4"
      >
        404
      </motion.h1>

      <h2 className="text-2xl font-semibold font-poppins text-gray-700 dark:text-dark-text mb-3">
        Page Not Found
      </h2>
      <p className="text-gray-500 dark:text-dark-muted font-inter mb-8 max-w-md">
        Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
      </p>

      <Link to="/" className="btn-primary">
        <FiHome size={16} />
        Back to Home
      </Link>
    </motion.div>
  );
}
