import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-navy-900/50">
      <div className="section-container">
        <SectionHeading
          label="Career"
          title="Work Experience"
          subtitle="Professional journey in education and event coordination"
        />

        <div className="max-w-4xl mx-auto space-y-8">
          {siteConfig.experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 md:p-8 relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold-500 to-transparent rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="heading-display text-xl text-navy-950 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-gold-600 dark:text-gold-400 font-medium">
                    {exp.organization}
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-navy-100 dark:bg-navy-800 text-navy-600 dark:text-navy-300 whitespace-nowrap">
                  {exp.duration}
                </span>
              </div>
              <p className="text-navy-600 dark:text-navy-300 leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
