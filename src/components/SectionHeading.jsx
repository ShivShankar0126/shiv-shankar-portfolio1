import { motion } from 'framer-motion';

export default function SectionHeading({ label, title, subtitle, variant = 'default' }) {
  const isDark = variant === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      {label && (
        <span className="inline-block text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">
          {label}
        </span>
      )}
      <h2
        className={`heading-display text-3xl md:text-4xl lg:text-5xl mb-4 ${
          isDark ? 'text-white' : 'text-navy-950 dark:text-white'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl mx-auto text-lg ${
            isDark ? 'text-navy-300' : 'text-navy-600 dark:text-navy-300'
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-6 flex justify-center">
        <div className="w-16 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent rounded-full" />
      </div>
    </motion.div>
  );
}
