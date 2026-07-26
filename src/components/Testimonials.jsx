import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="section max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-outfit font-medium mb-4">
          💬 Feedback
        </span>
        <h2 className="section-title">
          What People <span className="gradient-text">Say</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          Testimonials from colleagues and collaborators.
        </p>
      </motion.div>

      <div className="relative">
        {/* Decorative quote */}
        <div className="absolute -top-6 left-8 text-8xl text-primary-200 dark:text-primary-800 font-serif opacity-60 select-none pointer-events-none">"</div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.4 }}
            className="glass-card p-8 md:p-12"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <FiStar key={i} size={18} className="text-amber-400 fill-amber-400" />
              ))}
            </div>

            {/* Quote text */}
            <p className="text-gray-700 dark:text-dark-text font-inter text-base md:text-lg leading-relaxed mb-8 italic">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-poppins font-bold text-lg shadow-md`}>
                {t.initials}
              </div>
              <div>
                <p className="font-poppins font-bold text-gray-800 dark:text-dark-text">{t.name}</p>
                <p className="text-sm text-gray-500 dark:text-dark-muted font-inter">{t.role}</p>
                <p className="text-xs gradient-text font-outfit font-semibold">{t.company}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 bg-primary-500' : 'w-2 bg-primary-200 dark:bg-dark-border'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-primary-200 dark:border-dark-border text-primary-600 dark:text-primary-400 flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-gradient-primary text-white flex items-center justify-center hover:shadow-glow transition-shadow"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
