import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';

import Hero from './Components/Hero';
import Features from './Components/Features';
import Pricing from './Components/Pricing';
import Stats from './Components/Stats';
import HowItWorks from './Components/HowItWorks';
import UseCases from './Components/UseCases';
import Integrations from './Components/Integrations';
import Security from './Components/Security';
import FAQ from './Components/FAQ';
import CTA from './Components/CTA';
import Footer from './Components/Footer';
import NavBar from './Components/NavBar';
import Testimonials from './Components/Testimonials';

const LandingPage = () => {
  const [isDark, setIsDark] = useState(true);

  // Drive the CSS theme tokens (see landing.css)
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = isDark ? 'dark' : 'light';
    root.style.colorScheme = isDark ? 'dark' : 'light';
  }, [isDark]);

  // Smooth scrolling + animated anchor links
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15 });
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href');
      if (hash.length < 2) {
        e.preventDefault();
        return lenis.scrollTo(0);
      }
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -80 });
    };
    const onLock = (e) => (e.detail ? lenis.stop() : lenis.start());

    document.addEventListener('click', onClick);
    window.addEventListener('nl:lock', onLock);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('click', onClick);
      window.removeEventListener('nl:lock', onLock);
      lenis.destroy();
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div className="nl-root min-h-screen transition-colors duration-500">
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-[color:var(--accent)]"
      />
      <div className="nl-grain" aria-hidden="true" />

      <NavBar isDark={isDark} setIsDark={setIsDark} />

      <Hero isDark={isDark} />
      <Features isDark={isDark} />
      <HowItWorks isDark={isDark} />
      <Integrations isDark={isDark} />
      <UseCases isDark={isDark} />
      <Security isDark={isDark} />
      <Pricing isDark={isDark} />
      <Stats isDark={isDark} />
      <Testimonials isDark={isDark} />
      <FAQ isDark={isDark} />
      <CTA isDark={isDark} />
      <Footer isDark={isDark} />
    </div>
  );
};

export default LandingPage;