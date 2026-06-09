import { motion } from 'framer-motion';
import siteConfig from '../config/siteConfig';
import { useResumeAvailable } from '../hooks/useResumeAvailable';

export default function Hero() {
  const resumeAvailable = useResumeAvailable();

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-navy-50 dark:from-navy-950 dark:via-navy-900 dark:to-navy-950"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-navy-500/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="section-container section-padding relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-block text-gold-500 text-sm font-semibold tracking-widest uppercase mb-4"
            >
              Welcome
            </motion.span>

            <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-navy-950 dark:text-white leading-tight mb-4">
              {siteConfig.personal.name}
            </h1>

            <p className="text-lg sm:text-xl text-navy-600 dark:text-navy-300 font-medium mb-6">
              {siteConfig.personal.title}
            </p>

            <p className="text-lg text-navy-500 dark:text-navy-400 max-w-xl mb-8 leading-relaxed italic font-display">
              &ldquo;{siteConfig.personal.tagline}&rdquo;
            </p>

            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollTo('#about')} className="btn-primary">
                View Profile
              </button>
              <button onClick={() => scrollTo('#contact')} className="btn-secondary">
                Contact Me
              </button>
              {resumeAvailable ? (
                <a href={siteConfig.resume.path} download className="btn-gold">
                  Download Resume
                </a>
              ) : (
                <span className="btn-disabled" title="Upload resume.pdf to enable">
                  Download Resume
                </span>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500/20 to-navy-500/20 rounded-full blur-2xl scale-110" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full glass-card flex flex-col items-center justify-center overflow-hidden border-4 border-gold-500/30">
                {siteConfig.profilePhoto ? (
                  <img
                    src={siteConfig.profilePhoto}
                    alt={siteConfig.personal.name}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-navy-100 dark:bg-navy-800 flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-navy-400 dark:text-navy-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-navy-500 dark:text-navy-400">
                      Upload Profile Photo
                    </p>
                    <p className="text-xs text-navy-400 dark:text-navy-500 mt-1">
                      public/assets/profile/
                    </p>
                  </div>
                )}
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 glass-card px-4 py-2 rounded-xl"
              >
                <span className="text-gold-500 font-semibold text-sm">Available</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button
          onClick={() => scrollTo('#about')}
          className="flex flex-col items-center gap-2 text-navy-400 hover:text-gold-500 transition-colors"
          aria-label="Scroll to about section"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
