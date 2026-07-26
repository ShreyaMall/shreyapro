import { motion } from 'framer-motion';

const services = [
  { icon: '⚛️', title: 'React Development', desc: 'Building modern SPAs and dynamic UIs with React, hooks, and state management.', color: 'from-cyan-400 to-blue-500' },
  { icon: '🎨', title: 'Frontend Development', desc: 'Crafting pixel-perfect, responsive interfaces with HTML, CSS, JavaScript, and Tailwind.', color: 'from-purple-400 to-violet-600' },
  { icon: '📱', title: 'Responsive Websites', desc: 'Mobile-first websites that look stunning on every screen size and device.', color: 'from-pink-400 to-rose-500' },
  { icon: '☕', title: 'Java Backend', desc: 'Robust backend systems using Core Java, OOP principles, and design patterns.', color: 'from-amber-400 to-orange-500' },
  { icon: '🍃', title: 'Spring Boot APIs', desc: 'Scalable RESTful APIs and microservices with Spring Boot and Spring Security.', color: 'from-green-400 to-emerald-600' },
  { icon: '🔌', title: 'API Integration', desc: 'Seamlessly integrating third-party APIs and services into web applications.', color: 'from-indigo-400 to-blue-600' },
  { icon: '🌐', title: 'Landing Pages', desc: 'High-converting, visually stunning landing pages with compelling animations.', color: 'from-violet-400 to-purple-600' },
  { icon: '💼', title: 'Portfolio Websites', desc: 'Premium personal portfolio websites that make a lasting first impression.', color: 'from-teal-400 to-cyan-600' },
];

export default function Services() {
  return (
    <section id="services" className="section max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-outfit font-medium mb-4">
          🛠️ What I Do
        </span>
        <h2 className="section-title">
          My <span className="gradient-text">Services</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          I offer a wide range of development services to help bring your digital vision to life.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass-card p-6 space-y-4 hover:shadow-glow transition-all duration-300 cursor-default group"
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
              {s.icon}
            </div>
            <div>
              <h3 className="font-poppins font-bold text-base text-gray-800 dark:text-dark-text mb-2">
                {s.title}
              </h3>
              <p className="text-gray-500 dark:text-dark-muted text-sm font-inter leading-relaxed">
                {s.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
