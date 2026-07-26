import { motion } from 'framer-motion';
import { FiArrowRight, FiClock, FiTag } from 'react-icons/fi';
import { blogs } from '../data/blog';

function BlogCard({ blog, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="glass-card overflow-hidden hover:shadow-glow transition-all duration-300 group"
    >
      {/* Banner */}
      <div className={`h-36 bg-gradient-to-br ${blog.color} flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10" />
        <span className="text-5xl relative z-10">{blog.emoji}</span>
        <div className="absolute top-3 right-3 z-10">
          <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-outfit font-medium">
            {blog.category}
          </span>
        </div>
      </div>

      <div className="p-5 space-y-3">
        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-dark-muted font-inter">
          <span className="flex items-center gap-1"><FiClock size={11} /> {blog.readTime}</span>
          <span>{blog.date}</span>
        </div>

        <h3 className="font-poppins font-bold text-base text-gray-800 dark:text-dark-text leading-snug group-hover:gradient-text transition-all duration-300 line-clamp-2">
          {blog.title}
        </h3>

        <p className="text-gray-500 dark:text-dark-muted font-inter text-sm leading-relaxed line-clamp-2">
          {blog.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {blog.tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-outfit">
              <FiTag size={9} /> {tag}
            </span>
          ))}
        </div>

        <button className="flex items-center gap-2 text-primary-600 dark:text-primary-400 text-sm font-outfit font-semibold hover:gap-3 transition-all duration-200 pt-1">
          Read More <FiArrowRight size={14} />
        </button>
      </div>
    </motion.article>
  );
}

export default function Blog() {
  return (
    <section id="blog" className="section max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-outfit font-medium mb-4">
          📝 Articles
        </span>
        <h2 className="section-title">
          Latest <span className="gradient-text">Blog Posts</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          I write about development, design, and technology.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog, i) => (
          <BlogCard key={blog.id} blog={blog} index={i} />
        ))}
      </div>
    </section>
  );
}
