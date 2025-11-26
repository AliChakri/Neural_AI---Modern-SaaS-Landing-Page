import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Sun, Moon, Star } from 'lucide-react';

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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      isDark ? 'bg-slate-950 text-white' : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 text-slate-900'
    }`}>

      {/* ========== NAVIGATION ========== */}
      <NavBar isDark={isDark} setIsDark={setIsDark} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* ========== PAGE SECTIONS (CLEAN ORDER) ========== */}
      <Hero isDark={isDark} />
      <Features isDark={isDark} />
      <HowItWorks isDark={isDark} />
      <Integrations isDark={isDark} />
      <UseCases isDark={isDark} />
      <Security isDark={isDark} />
      <Pricing isDark={isDark} />
      <Stats isDark={isDark} />

      {/* ========== TESTIMONIALS ========== */}
      <Testimonials isDark={isDark} />

      {/* FAQ */}
      <FAQ isDark={isDark} />

      {/* Final CTA */}
      <CTA isDark={isDark} />

      {/* Footer */}
      <Footer isDark={isDark} />
    </div>
  );
};

export default LandingPage;
