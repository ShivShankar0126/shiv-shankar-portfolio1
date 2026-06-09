import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedAchievement from './components/FeaturedAchievement';
import Stats from './components/Stats';
import Experience from './components/Experience';
import Education from './components/Education';
import Timeline from './components/Timeline';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import LinkedIn from './components/LinkedIn';
import Contact from './components/Contact';
import Footer from './components/Footer';
import siteConfig from './config/siteConfig';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Helmet>
        <title>{siteConfig.seo.title}</title>
        <meta name="description" content={siteConfig.seo.description} />
        <meta name="keywords" content={siteConfig.seo.keywords} />
        <meta property="og:title" content={siteConfig.seo.title} />
        <meta property="og:description" content={siteConfig.seo.description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={siteConfig.seo.title} />
        <meta name="twitter:description" content={siteConfig.seo.description} />
        <link rel="canonical" href="https://shivshankar.dev" />
      </Helmet>

      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-white dark:bg-navy-950 text-navy-950 dark:text-white transition-colors duration-300">
          <Navbar />
          <main>
            <Hero />
            <About />
            <FeaturedAchievement />
            <Stats />
            <Experience />
            <Education />
            <Timeline />
            <Skills />
            <Certifications />
            <Resume />
            <Gallery />
            <Testimonials />
            <LinkedIn />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
