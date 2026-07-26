import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';

const certs = [
  {
    id: 1,
    title: 'Data Analytics Training Certificate',
    issuer: 'Capgemini',
    date: 'August 2023',
    icon: '📊',
    color: 'from-blue-400 to-indigo-600',
    skills: ['Excel', 'SQL', 'Power BI', 'Statistics'],
    available: true,
  },
  {
    id: 2,
    title: 'PG-DAC Completion Certificate',
    issuer: 'CDAC Noida',
    date: '2025 (Upcoming)',
    icon: '🎓',
    color: 'from-purple-500 to-violet-600',
    skills: ['Java', 'Spring Boot', 'React', 'Cloud'],
    available: false,
  },
  {
    id: 3,
    title: 'React Developer Certification',
    issuer: 'Coursera / Meta',
    date: '2024',
    icon: '⚛️',
    color: 'from-cyan-400 to-blue-500',
    skills: ['React', 'JavaScript', 'Redux', 'APIs'],
    available: false,
  },
  {
    id: 4,
    title: 'Java Programming Fundamentals',
    issuer: 'NPTEL / IIT',
    date: '2023',
    icon: '☕',
    color: 'from-amber-400 to-orange-500',
    skills: ['Java', 'OOP', 'Data Structures'],
    available: false,
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="section max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-outfit font-medium mb-4">
          🏆 Achievements
        </span>
        <h2 className="section-title">
          My <span className="gradient-text">Certificates</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          Certifications and achievements that validate my expertise.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {certs.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass-card overflow-hidden hover:shadow-glow transition-all duration-300"
          >
            {/* Top banner */}
            <div className={`h-32 bg-gradient-to-br ${cert.color} flex items-center justify-center relative overflow-hidden`}>
              <div className="absolute inset-0 bg-white/10" />
              <span className="text-5xl relative z-10">{cert.icon}</span>
            </div>

            <div className="p-5 space-y-3">
              <h3 className="font-poppins font-bold text-sm text-gray-800 dark:text-dark-text leading-snug">
                {cert.title}
              </h3>
              <div className="space-y-1">
                <p className="gradient-text font-outfit font-semibold text-xs">{cert.issuer}</p>
                <p className="text-xs text-gray-400 dark:text-dark-muted font-inter">{cert.date}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-outfit">
                    {s}
                  </span>
                ))}
              </div>
              <button
                disabled={!cert.available}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-outfit font-medium transition-all ${
                  cert.available
                    ? 'bg-gradient-primary text-white hover:shadow-glow'
                    : 'bg-gray-100 dark:bg-dark-border text-gray-400 dark:text-dark-muted cursor-not-allowed'
                }`}
              >
                <FiDownload size={13} />
                {cert.available ? 'Download' : 'Coming Soon'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
