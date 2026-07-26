import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const categories = [
  { key: 'frontend', label: 'Frontend', icon: '🎨', color: 'from-cyan-400 to-blue-500' },
  { key: 'backend', label: 'Backend', icon: '⚙️', color: 'from-green-400 to-emerald-600' },
  { key: 'database', label: 'Database', icon: '🗄️', color: 'from-yellow-400 to-orange-500' },
  { key: 'programming', label: 'Programming', icon: '💻', color: 'from-purple-500 to-violet-600' },
  { key: 'tools', label: 'Tools & Others', icon: '🛠️', color: 'from-pink-400 to-rose-500' },
];

function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -4 }}
      className="glass-card p-4 space-y-3 hover:shadow-glow transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{skill.icon}</span>
          <span className="font-poppins font-semibold text-sm text-gray-800 dark:text-dark-text">{skill.name}</span>
        </div>
        <span className="text-xs font-outfit font-medium text-primary-500">{skill.level}%</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.06 + 0.3, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-outfit font-medium mb-4">
          ⚡ Technical Skills
        </span>
        <h2 className="section-title">
          My <span className="gradient-text">Skills</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          Technologies and tools I use to bring ideas to life.
        </p>
      </motion.div>

      <div className="space-y-10">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.key}
            initial={{ opacity: 0, x: ci % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Category header */}
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl shadow-md`}>
                {cat.icon}
              </div>
              <h3 className="font-poppins font-bold text-xl text-gray-800 dark:text-dark-text">{cat.label}</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-primary-200 to-transparent dark:from-dark-border" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {(skills[cat.key] || []).map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
