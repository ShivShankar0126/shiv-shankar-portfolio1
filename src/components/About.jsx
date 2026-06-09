import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-navy-950">
      <div className="section-container">
        <SectionHeading label="About Me" title="Professional Summary" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-gold-500 to-gold-400" />
            <p className="text-lg md:text-xl text-navy-700 dark:text-navy-200 leading-relaxed">
              {siteConfig.about.summary}
            </p>
            {siteConfig.personal.city && (
              <p className="mt-6 flex items-center gap-2 text-navy-500 dark:text-navy-400">
                <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {siteConfig.personal.city}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
