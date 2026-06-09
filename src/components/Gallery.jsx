import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function Gallery() {
  const { gallery } = siteConfig;
  const hasImages = gallery.images.length > 0;

  return (
    <section id="gallery" className="section-padding bg-white dark:bg-navy-950">
      <div className="section-container">
        <SectionHeading
          label="Portfolio"
          title={gallery.title}
          subtitle="Moments from conferences, workshops, and professional events"
        />

        {!hasImages && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {gallery.categories.map((cat) => (
              <span
                key={cat}
                className="px-4 py-2 rounded-full text-sm font-medium bg-navy-100 dark:bg-navy-800 text-navy-600 dark:text-navy-300"
              >
                {cat}
              </span>
            ))}
          </motion.div>
        )}

        {hasImages ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {gallery.images.map((img, i) => (
              <motion.div
                key={img.src || i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative aspect-square rounded-2xl overflow-hidden glass-card"
              >
                <img
                  src={img.src}
                  alt={img.alt || 'Event photo'}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                {img.caption && (
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-navy-950/80 to-transparent">
                    <p className="text-white text-sm font-medium">{img.caption}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="aspect-square rounded-2xl border-2 border-dashed border-navy-200 dark:border-navy-700 flex flex-col items-center justify-center p-4 bg-navy-50/50 dark:bg-navy-900/30"
                >
                  <svg className="w-8 h-8 text-navy-300 dark:text-navy-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {n === 1 && (
                    <p className="text-xs text-center text-navy-400 dark:text-navy-500 font-medium">
                      {gallery.placeholder}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
