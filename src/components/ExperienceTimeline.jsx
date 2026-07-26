import { motion } from 'framer-motion';
import { experience } from '../data/experience';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-outfit font-medium mb-4">
          💼 Work & Training
        </span>
        <h2 className="section-title">
          My <span className="gradient-text">Experience</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          Professional training and hands-on experience that shaped my skills.
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-lavender-400 to-pink-accent hidden md:block" />

        <div className="space-y-8">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative flex gap-6 md:gap-8"
            >
              {/* Dot */}
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center text-2xl shadow-glow z-10">
                  {exp.icon}
                </div>
              </div>

              {/* Card */}
              <div className="flex-1 glass-card p-6 hover:shadow-glow transition-all duration-300">
                <div className="flex flex-wrap gap-3 items-start justify-between mb-3">
                  <div>
                    <h3 className="font-poppins font-bold text-xl text-gray-800 dark:text-dark-text">{exp.role}</h3>
                    <p className="gradient-text font-outfit font-semibold text-base">{exp.company}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-outfit">
                      {exp.period}
                    </span>
                    <p className="text-xs text-gray-400 dark:text-dark-muted font-inter">{exp.location}</p>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-dark-muted font-inter text-sm leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-outfit font-medium">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Achievements */}
                <div className="space-y-1.5">
                  <p className="text-xs font-poppins font-semibold text-gray-600 dark:text-dark-muted uppercase tracking-wide mb-2">Key Achievements</p>
                  {exp.achievements.map((a, ai) => (
                    <div key={ai} className="flex items-start gap-2 text-sm text-gray-600 dark:text-dark-muted font-inter">
                      <span className="text-primary-500 mt-0.5 flex-shrink-0">▸</span>
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
