import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, Moon, Shield, Sun, X, Zap } from 'lucide-react';
import Magnetic from './Magnetic';

const EASE = [0.2, 0.8, 0.2, 1];

export const Logo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="var(--surface)" stroke="var(--line)" />
    <path d="M9.5 22.5v-13l13 13v-13" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9.5" cy="9.5" r="2.3" fill="var(--signal)" />
    <circle cx="22.5" cy="22.5" r="2.3" fill="var(--signal)" />
  </svg>
);

const links = [
  {
    name: 'Features',
    href: '#features',
    id: 'features',
    dropdown: [
      { icon: Zap, name: 'AI Automation', desc: 'Automate your workflow', href: '#features' },
      { icon: Shield, name: 'Security', desc: 'Enterprise-grade protection', href: '#security' },
    ],
  },
  { name: 'Pricing', href: '#pricing', id: 'pricing' },
  { name: 'Use Cases', href: '#use-cases', id: 'use-cases' },
  { name: 'Resources', href: '#resources', id: 'resources' },
];

const NavBar = ({ isDark, setIsDark }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(null);
  const [hover, setHover] = useState(null);
  const [active, setActive] = useState('');

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // Highlight the link of the section currently in view
  useEffect(() => {
    const ids = ['features', 'security', 'use-cases', 'pricing', 'resources'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock scroll while the mobile menu is open (LandingPage listens for this to pause Lenis)
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('nl:lock', { detail: open }));
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const toggleTheme = () => setIsDark(!isDark);
  const isActive = (l) => l.id === active || (l.id === 'features' && active === 'security');

  const ThemeIcon = ({ className = '' }) => (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={isDark ? 'sun' : 'moon'}
        initial={{ y: 14, rotate: -60, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        exit={{ y: -14, rotate: 60, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={className}
      >
        {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
      </motion.span>
    </AnimatePresence>
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[99] flex justify-center px-3 pt-3 sm:pt-4">
        <motion.nav
          aria-label="Main"
          initial={{ y: -90, opacity: 0 }}
          animate={{ y: 0, opacity: 1, maxWidth: scrolled ? 880 : 1200 }}
          transition={{ y: { duration: 0.9, ease: EASE, delay: 0.3 }, opacity: { duration: 0.6, delay: 0.3 }, maxWidth: { duration: 0.6, ease: EASE } }}
          className="nl-glass pointer-events-auto flex w-full items-center justify-between rounded-2xl border border-[color:var(--line)] py-2 pl-3 pr-2 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.5)] sm:pl-4"
        >
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-3">
            <motion.span whileHover={{ rotate: -8, scale: 1.06 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }} className="block">
              <Logo />
            </motion.span>
            <span className="f-display text-xl font-semibold leading-none">NeuralAI</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex" onMouseLeave={() => { setHover(null); setMenu(null); }}>
            {links.map((l) => (
              <div
                key={l.name}
                className="relative"
                onMouseEnter={() => { setHover(l.name); setMenu(l.dropdown ? l.name : null); }}
                onFocus={() => l.dropdown && setMenu(l.name)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null); }}
              >
                <a
                  href={l.href}
                  className="relative flex items-center gap-1 px-4 py-2 text-sm font-medium text-[color:var(--muted)] transition-colors hover:text-[color:var(--text)]"
                  style={isActive(l) ? { color: 'var(--text)' } : undefined}
                  aria-haspopup={l.dropdown ? 'true' : undefined}
                  aria-expanded={l.dropdown ? menu === l.name : undefined}
                >
                  {hover === l.name && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-xl bg-[color:var(--surface-2)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{l.name}</span>
                  {l.dropdown && <ChevronDown className={`relative h-3.5 w-3.5 transition-transform ${menu === l.name ? 'rotate-180' : ''}`} />}
                  {isActive(l) && <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[color:var(--accent)]" />}
                </a>

                <AnimatePresence>
                  {l.dropdown && menu === l.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full w-80 pt-3"
                    >
                      <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] p-2 shadow-2xl">
                        {l.dropdown.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-[color:var(--surface-2)]"
                          >
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] text-[color:var(--accent)]">
                              <item.icon className="h-5 w-5" />
                            </span>
                            <span className="flex-1">
                              <span className="block text-sm font-semibold">{item.name}</span>
                              <span className="block text-xs text-[color:var(--muted)]">{item.desc}</span>
                            </span>
                            <ArrowRight className="h-4 w-4 -translate-x-1 text-[color:var(--muted)] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-[color:var(--line)] transition-colors hover:bg-[color:var(--surface-2)]"
            >
              <ThemeIcon />
            </button>
            <button className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[color:var(--muted)] transition-colors hover:text-[color:var(--text)]">
              Sign in
            </button>
            <Magnetic className="group flex items-center gap-2 rounded-xl bg-[color:var(--accent)] px-5 py-2.5 text-sm font-semibold text-[color:var(--accent-ink)]">
              Get started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Magnetic>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[color:var(--line)] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.nav>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[98] overflow-y-auto bg-[color:var(--bg)] px-6 pb-10 pt-28 lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }}
              className="space-y-1"
            >
              {links.map((l) => (
                <motion.li key={l.name} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="f-display block border-b border-[color:var(--line)] py-4 text-4xl font-semibold">
                    {l.name}
                  </a>
                  {l.dropdown && (
                    <div className="flex flex-wrap gap-2 py-3">
                      {l.dropdown.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2 rounded-full border border-[color:var(--line)] px-4 py-2 text-sm text-[color:var(--muted)]"
                        >
                          <item.icon className="h-4 w-4 text-[color:var(--accent)]" />
                          {item.name}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.6 } }}
              className="mt-8 space-y-3"
            >
              <button
                onClick={toggleTheme}
                className="flex w-full items-center justify-between rounded-2xl border border-[color:var(--line)] p-4"
              >
                <span className="text-sm font-semibold">{isDark ? 'Light mode' : 'Dark mode'}</span>
                <ThemeIcon />
              </button>
              <button className="w-full rounded-2xl border border-[color:var(--line)] py-4 text-sm font-semibold">Sign in</button>
              <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[color:var(--accent)] py-4 text-sm font-semibold text-[color:var(--accent-ink)]">
                Get started free <ArrowRight className="h-4 w-4" />
              </button>
              <p className="pt-2 text-center text-sm text-[color:var(--muted)]">14-day free trial. No credit card.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;