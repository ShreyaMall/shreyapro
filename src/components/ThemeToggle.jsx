import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative w-14 h-7 rounded-full p-0.5 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
        isDark ? 'bg-primary-600' : 'bg-primary-100 border border-primary-200'
      } ${className}`}
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`w-6 h-6 rounded-full flex items-center justify-center ${
          isDark ? 'bg-white translate-x-7' : 'bg-primary-600 translate-x-0'
        }`}
      >
        {isDark ? (
          <FiMoon size={13} className="text-primary-700" />
        ) : (
          <FiSun size={13} className="text-white" />
        )}
      </motion.div>
    </motion.button>
  );
}
