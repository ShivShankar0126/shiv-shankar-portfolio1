import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function Testimonials() {
  const { testimonials } = siteConfig;
  const hasTestimonials = testimonials.length > 0;

  return (
    <section id="testimonials" className="section-padding bg-gray-50 dark:bg-navy-900/50">
      <div className="section-container">
        <SectionHeading
          label="Endorsements"
          title="Testimonials"
          subtitle="What colleagues and partners say"
        />

        {hasTestimonials ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id || i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 md:p-8 relative hover:shadow-xl transition-all duration-300"
              >
                <svg className="w-8 h-8 text-gold-500/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-navy-700 dark:text-navy-200 leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  {t.avatar && (
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover"
                      loading="lazy"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-navy-950 dark:text-white text-sm">
                      {t.name}
                    </p>
                    {t.role && (
                      <p className="text-xs text-navy-500 dark:text-navy-400">{t.role}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="glass-card p-12 text-center border-2 border-dashed border-navy-200 dark:border-navy-700">
              <svg className="w-12 h-12 mx-auto mb-4 text-navy-300 dark:text-navy-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-lg font-medium text-navy-600 dark:text-navy-300">
                Testimonials will appear here.
              </p>
              <p className="text-sm text-navy-400 dark:text-navy-500 mt-2">
                Add entries to the testimonials array in siteConfig.js
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
