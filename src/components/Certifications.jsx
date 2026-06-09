import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function Certifications() {
  const { certifications } = siteConfig;
  const hasCerts = certifications.length > 0;

  return (
    <section id="certifications" className="section-padding bg-white dark:bg-navy-950">
      <div className="section-container">
        <SectionHeading
          label="Credentials"
          title="Certifications"
          subtitle="Professional certifications and credentials"
        />

        {hasCerts ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id || i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {cert.image && (
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="w-full h-32 object-contain mb-4 rounded-lg"
                    loading="lazy"
                  />
                )}
                <h3 className="heading-display text-lg text-navy-950 dark:text-white">
                  {cert.name}
                </h3>
                {cert.issuer && (
                  <p className="text-gold-600 dark:text-gold-400 text-sm font-medium mt-1">
                    {cert.issuer}
                  </p>
                )}
                {cert.year && (
                  <p className="text-navy-500 dark:text-navy-400 text-sm mt-1">{cert.year}</p>
                )}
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
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-navy-100 dark:bg-navy-800 flex items-center justify-center">
                <svg className="w-8 h-8 text-navy-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-lg font-medium text-navy-600 dark:text-navy-300">
                Add Certifications Here
              </p>
              <p className="text-sm text-navy-400 dark:text-navy-500 mt-2">
                Update the certifications array in siteConfig.js
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
