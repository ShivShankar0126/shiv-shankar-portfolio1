import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function Education() {
  return (
    <section id="education" className="section-padding bg-white dark:bg-navy-950">
      <div className="section-container">
        <SectionHeading
          label="Academics"
          title="Education"
          subtitle="Academic background and qualifications"
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {siteConfig.education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 md:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-800 to-navy-950 flex items-center justify-center mb-4 group-hover:from-gold-500 group-hover:to-gold-600 transition-colors">
                <svg className="w-6 h-6 text-white group-hover:text-navy-950 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              <h3 className="heading-display text-xl text-navy-950 dark:text-white mb-1">
                {edu.degree}
              </h3>
              <p className="text-gold-600 dark:text-gold-400 font-medium mb-1">
                {edu.institution}
              </p>
              <p className="text-sm text-navy-500 dark:text-navy-400 mb-3">{edu.year}</p>
              <p className="text-navy-600 dark:text-navy-300 text-sm leading-relaxed">
                {edu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
