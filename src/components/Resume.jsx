import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useResumeAvailable } from '../hooks/useResumeAvailable';
import siteConfig from '../config/siteConfig';

export default function Resume() {
  const resumeAvailable = useResumeAvailable();

  return (
    <section id="resume" className="section-padding bg-gray-50 dark:bg-navy-900/50">
      <div className="section-container">
        <SectionHeading
          label="Resume"
          title="Professional Resume"
          subtitle="Download a copy of my professional credentials"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl" />

            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 flex items-center justify-center">
              <svg className="w-10 h-10 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>

            {!resumeAvailable && (
              <p className="text-lg font-medium text-navy-600 dark:text-navy-300 mb-2">
                {siteConfig.resume.comingSoonText}
              </p>
            )}

            {resumeAvailable ? (
              <p className="text-navy-500 dark:text-navy-400 mb-8">
                My resume is ready for download.
              </p>
            ) : (
              <p className="text-sm text-navy-400 dark:text-navy-500 mb-8">
                Upload your resume to{' '}
                <code className="px-2 py-0.5 rounded bg-navy-100 dark:bg-navy-800 text-navy-600 dark:text-navy-300">
                  public/assets/resume/resume.pdf
                </code>
              </p>
            )}

            {resumeAvailable ? (
              <a
                href={siteConfig.resume.path}
                download
                className="btn-gold"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
            ) : (
              <span className="btn-disabled" aria-disabled="true">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
