import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import siteConfig from '../config/siteConfig';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${siteConfig.personal.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="section-padding bg-white dark:bg-navy-950">
      <div className="section-container">
        <SectionHeading
          label="Get in Touch"
          title="Contact Me"
          subtitle="Interested in collaboration? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <a
              href={`mailto:${siteConfig.personal.email}`}
              className="flex items-center gap-4 p-5 glass-card hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                <span className="text-xl" aria-hidden="true">📧</span>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-500">
                  Email
                </p>
                <p className="text-navy-950 dark:text-white font-medium">
                  {siteConfig.personal.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${siteConfig.personal.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-4 p-5 glass-card hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                <span className="text-xl" aria-hidden="true">📞</span>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-500">
                  Phone
                </p>
                <p className="text-navy-950 dark:text-white font-medium">
                  {siteConfig.personal.phone}
                </p>
              </div>
            </a>

            <a
              href={siteConfig.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 glass-card hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0A66C2]/10 flex items-center justify-center group-hover:bg-[#0A66C2]/20 transition-colors">
                <svg className="w-6 h-6 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.063 2.063 0 01-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-500">
                  LinkedIn
                </p>
                <p className="text-navy-950 dark:text-white font-medium">
                  {siteConfig.personal.linkedinDisplay}
                </p>
              </div>
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass-card p-6 md:p-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-700 text-navy-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-shadow"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-700 text-navy-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-shadow"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-700 text-navy-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-shadow resize-none"
                placeholder="Your message..."
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              {submitted ? 'Opening email client...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
