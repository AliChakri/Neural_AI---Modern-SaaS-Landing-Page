import React, { useState } from 'react';
import { ArrowRight, Check, Facebook, Github, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react';
import { Logo } from './NavBar';

const LINKS = [
  {
    title: 'Product',
    links: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'API docs', href: '#', badge: 'New' },
      { name: 'Integrations', href: '#' },
      { name: 'Changelog', href: '#' },
      { name: 'Roadmap', href: '#', badge: 'Hot' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About us', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Careers', href: '#', badge: '3 open' },
      { name: 'Press kit', href: '#' },
      { name: 'Contact', href: '#' },
      { name: 'Partners', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Documentation', href: '#' },
      { name: 'Help center', href: '#' },
      { name: 'Community', href: '#' },
      { name: 'Tutorials', href: '#' },
      { name: 'Webinars', href: '#' },
      { name: 'API status', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy policy', href: '#' },
      { name: 'Terms of service', href: '#' },
      { name: 'Cookie policy', href: '#' },
      { name: 'Security', href: '#security' },
      { name: 'Compliance', href: '#' },
      { name: 'GDPR', href: '#' },
    ],
  },
];

const SOCIALS = [
  { icon: Twitter, name: 'Twitter' },
  { icon: Linkedin, name: 'LinkedIn' },
  { icon: Github, name: 'GitHub' },
  { icon: Instagram, name: 'Instagram' },
  { icon: Youtube, name: 'YouTube' },
  { icon: Facebook, name: 'Facebook' },
];

const CONTACT = [
  { icon: Mail, text: 'support@neuralai.com', href: 'mailto:support@neuralai.com' },
  { icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  { icon: MapPin, text: 'Algiers, Algeria', href: '#' },
];

const BADGES = ['SOC 2', 'ISO 27001', 'GDPR'];

const Footer = ({ isDark }) => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    // TODO: send `email` to your newsletter provider
    setDone(true);
  };

  return (
    <footer className="relative overflow-hidden border-t border-[color:var(--line)] bg-[color:var(--bg-2)]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <div className="grid items-end gap-8 border-b border-[color:var(--line)] py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <h2 className="f-display text-4xl font-semibold leading-[1] sm:text-5xl">Product news, once a month.</h2>
          <div>
            {done ? (
              <p role="status" className="flex items-center gap-3 text-lg">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[color:var(--signal)] text-[color:var(--accent-ink)]">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                Thanks. We’ll write to {email}.
              </p>
            ) : (
              <form onSubmit={subscribe} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-w-0 flex-1 rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] px-5 py-4 text-[color:var(--text)] placeholder:text-[color:var(--muted)] transition-colors focus:border-[color:var(--accent)] focus:outline-none"
                />
                <button type="submit" className="group flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--accent)] px-7 py-4 font-semibold text-[color:var(--accent-ink)] transition-transform active:scale-[0.97]">
                  Subscribe
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
            <p className="mt-3 text-sm text-[color:var(--muted)]">No spam. Unsubscribe whenever you like.</p>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-2 gap-10 py-16 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <Logo size={36} />
              <span className="f-display text-2xl font-semibold">NeuralAI</span>
            </a>
            <p className="mt-5 max-w-sm leading-relaxed text-[color:var(--muted)]">
              Helping businesses worldwide run their work with artificial intelligence.
            </p>

            <ul className="mt-6 space-y-3">
              {CONTACT.map((c) => (
                <li key={c.text}>
                  <a href={c.href} className="group inline-flex items-center gap-3 text-sm text-[color:var(--muted)] transition-colors hover:text-[color:var(--text)]">
                    <c.icon className="h-4 w-4 text-[color:var(--accent)]" />
                    {c.text}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2">
              {BADGES.map((b) => (
                <li key={b} className="flex items-center gap-1.5 rounded-full border border-[color:var(--line)] px-3 py-1.5 text-xs font-semibold">
                  <Check className="h-3 w-3 text-[color:var(--signal)]" strokeWidth={3} /> {b}
                </li>
              ))}
            </ul>
          </div>

          {LINKS.map((s) => (
            <nav key={s.title} aria-label={s.title} className="lg:col-span-2">
              <h3 className="f-display text-lg font-semibold">{s.title}</h3>
              <ul className="mt-5 space-y-3">
                {s.links.map((l) => (
                  <li key={l.name}>
                    <a href={l.href} className="inline-flex items-center gap-2 text-sm text-[color:var(--muted)] transition-colors hover:text-[color:var(--text)]">
                      {l.name}
                      {l.badge && (
                        <span className="rounded-full bg-[color:var(--surface-2)] px-2 py-0.5 text-[10px] font-bold text-[color:var(--accent)]">{l.badge}</span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[color:var(--line)] py-8 md:flex-row md:items-center">
          <p className="text-sm text-[color:var(--muted)]">© {new Date().getFullYear()} NeuralAI. All rights reserved. Made in Algeria.</p>
          <ul className="flex gap-2">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href="#"
                  aria-label={s.name}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-[color:var(--line)] text-[color:var(--muted)] transition-all hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Outlined wordmark */}
      <div
        aria-hidden="true"
        className="f-display -mb-[0.12em] select-none whitespace-nowrap text-center font-semibold leading-[0.8]"
        style={{ fontSize: 'clamp(4rem, 22vw, 20rem)', color: 'transparent', WebkitTextStroke: '1px var(--line)' }}
      >
        NeuralAI
      </div>
    </footer>
  );
};

export default Footer;