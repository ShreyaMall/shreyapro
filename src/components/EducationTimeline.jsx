import { motion } from 'framer-motion';
import { education } from '../data/education';

export default function EducationTimeline() {
  return (
    <section id="education" className="section max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-outfit font-medium mb-4">
          🎓 Academic Background
        </span>
        <h2 className="section-title">
          My <span className="gradient-text">Education</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          My academic journey that built my technical foundation.
        </p>
      </motion.div>

      <div className="relative">
        {/* Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-lavender-400 to-pink-accent hidden md:block" />

        <div className="space-y-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative flex gap-6 md:gap-8"
            >
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-2xl shadow-md z-10`}>
                  {edu.icon}
                </div>
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.01, y: -3 }}
                className="flex-1 glass-card p-6 hover:shadow-glow transition-all duration-300"
              >
                <div className="flex flex-wrap gap-3 items-start justify-between mb-2">
                  <div>
                    <h3 className="font-poppins font-bold text-lg text-gray-800 dark:text-dark-text">{edu.degree}</h3>
                    <p className="text-primary-600 dark:text-primary-400 font-outfit font-medium text-sm">{edu.institution}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-outfit">
                      {edu.period}
                    </span>
                    <p className="text-xs font-semibold gradient-text">{edu.grade}</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-dark-muted font-inter text-sm leading-relaxed mb-3">
                  {edu.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.courses.map((c) => (
                    <span key={c} className="px-2 py-0.5 rounded-full text-xs font-outfit bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                      {c}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
