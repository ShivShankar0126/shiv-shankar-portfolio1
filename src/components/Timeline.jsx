import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function Timeline() {
  return (
    <section className="section-padding bg-white dark:bg-navy-950">
      <div className="section-container">
        <SectionHeading
          label="Journey"
          title="Achievement Timeline"
          subtitle="Milestones along the professional path"
        />

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-500 via-gold-400 to-transparent md:-translate-x-1/2" />

          {siteConfig.timeline.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative flex items-start gap-6 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="hidden md:block md:w-1/2" />
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-gold-500 border-4 border-white dark:border-navy-950 md:-translate-x-1/2 z-10" />
              <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-8' : 'md:pr-8 md:text-right'}`}>
                <div className="glass-card p-6 hover:shadow-xl transition-shadow">
                  <span className="text-gold-500 font-semibold text-sm">{item.year}</span>
                  <h3 className="heading-display text-xl text-navy-950 dark:text-white mt-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-navy-600 dark:text-navy-300 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
