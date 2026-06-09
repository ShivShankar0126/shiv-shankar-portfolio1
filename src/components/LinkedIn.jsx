import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function LinkedIn() {
  return (
    <section id="linkedin" className="section-padding bg-navy-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-500/10 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <SectionHeading
          variant="dark"
          label="Connect"
          title="Professional Network"
          subtitle="Let's connect and explore collaboration opportunities in education"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="glass-card p-8 md:p-12 bg-white/5 border-white/10">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#0A66C2] flex items-center justify-center">
              <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.063 2.063 0 01-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </div>

            <h3 className="heading-display text-2xl text-white mb-2">
              {siteConfig.personal.name}
            </h3>
            <p className="text-navy-300 mb-2">{siteConfig.personal.title}</p>
            <p className="text-sm text-navy-400 mb-8">{siteConfig.personal.linkedinDisplay}</p>

            <a
              href={siteConfig.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.063 2.063 0 01-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              View LinkedIn Profile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
