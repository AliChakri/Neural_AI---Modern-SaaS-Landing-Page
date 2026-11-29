import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HelpCircle, Mail, MessageCircle, Phone, Plus, Search, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

const EASE = [0.2, 0.8, 0.2, 1];

const CATEGORIES = [
  { id: 'all', name: 'All', icon: HelpCircle },
  { id: 'general', name: 'General', icon: Sparkles },
  { id: 'billing', name: 'Billing', icon: Mail },
  { id: 'technical', name: 'Technical', icon: MessageCircle },
];

const FAQS = [
  { category: 'technical', featured: true, q: 'How does the AI technology work?', a: 'Our AI uses state-of-the-art neural networks trained on billions of data points to provide accurate predictions and insights in real time. It employs advanced machine learning, including deep learning, natural language processing, and computer vision.' },
  { category: 'billing', featured: true, q: 'Can I cancel my subscription anytime?', a: 'Yes. You can cancel at any time with no questions asked. Your data stays accessible for 30 days after cancellation, so you have plenty of time to export it.' },
  { category: 'general', featured: true, q: 'Do you offer a free trial?', a: 'Yes. All new users get a 14-day free trial with full access to Pro features. No credit card required, so you can explore everything and decide if it’s right for you.' },
  { category: 'general', q: 'What kind of support do you provide?', a: 'We offer 24/7 email support on all plans, priority support for Pro users, and dedicated support for Enterprise customers, who also get a dedicated account manager.' },
  { category: 'technical', q: 'How secure is my data?', a: 'Security is our top priority. We use bank-level encryption (AES-256), are SOC 2 certified, and comply with GDPR and CCPA. All data is encrypted in transit and at rest.' },
  { category: 'billing', q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and wire transfers for Enterprise customers. All payments are processed securely through Stripe.' },
  { category: 'technical', q: 'Can I integrate with my existing tools?', a: 'Yes. We integrate with over 100 popular tools including Slack, Salesforce, Google Workspace, and Microsoft 365, and provide a comprehensive REST API for custom integrations.' },
  { category: 'general', q: 'Do you offer training or onboarding?', a: 'Yes. Pro and Enterprise customers receive full onboarding with video tutorials, documentation, live training sessions, and dedicated support.' },
];

const CONTACT = [
  { icon: Mail, label: 'Email support', value: 'support@neuralai.com', href: 'mailto:support@neuralai.com' },
  { icon: MessageCircle, label: 'Live chat', value: 'Available 24/7', href: '#' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
];

const FAQ = ({ isDark }) => {
  const [open, setOpen] = useState(FAQS[0].q);
  const [term, setTerm] = useState('');
  const [cat, setCat] = useState('all');

  const list = FAQS.filter((f) => {
    const s = term.trim().toLowerCase();
    return (cat === 'all' || f.category === cat) && (!s || f.q.toLowerCase().includes(s) || f.a.toLowerCase().includes(s));
  });

  return (
    <section id="faq" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading, search, filters */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="f-display text-4xl font-semibold leading-[1] sm:text-6xl"
              >
                Questions, answered.
              </motion.h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[color:var(--muted)]">
                Everything you need to know about the platform and how it works.
              </p>

              <div className="relative mt-8">
                <label htmlFor="faq-search" className="sr-only">Search questions</label>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[color:var(--muted)]" />
                <input
                  id="faq-search"
                  type="search"
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  placeholder="Search for answers"
                  className="w-full rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] py-4 pl-12 pr-4 text-base text-[color:var(--text)] placeholder:text-[color:var(--muted)] transition-colors focus:border-[color:var(--accent)] focus:outline-none"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {CATEGORIES.map((c) => {
                  const on = cat === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setCat(c.id)}
                      aria-pressed={on}
                      className="relative flex items-center gap-2 rounded-full border border-[color:var(--line)] px-4 py-2 text-sm font-semibold transition-colors"
                      style={{ color: on ? 'var(--accent-ink)' : 'var(--muted)' }}
                    >
                      {on && (
                        <motion.span layoutId="faq-cat" className="absolute inset-0 rounded-full bg-[color:var(--accent)]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                      )}
                      <c.icon className="relative h-4 w-4" />
                      <span className="relative">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-7">
            {list.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[color:var(--line)] p-12 text-center">
                <p className="text-lg text-[color:var(--muted)]">No answers match “{term}”.</p>
                <button onClick={() => { setTerm(''); setCat('all'); }} className="mt-4 text-sm font-semibold text-[color:var(--accent)]">
                  Clear search and filters
                </button>
              </div>
            ) : (
              <ul className="border-t border-[color:var(--line)]">
                <AnimatePresence initial={false}>
                  {list.map((f) => {
                    const on = open === f.q;
                    return (
                      <motion.li
                        key={f.q}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-b border-[color:var(--line)]"
                      >
                        <button
                          onClick={() => setOpen(on ? null : f.q)}
                          aria-expanded={on}
                          className="flex w-full items-start justify-between gap-6 py-6 text-left"
                        >
                          <span className="f-display text-xl font-semibold sm:text-2xl" style={{ color: on ? 'var(--text)' : 'var(--muted)', transition: 'color .3s' }}>
                            {f.q}
                            {f.featured && (
                              <span className="ml-3 rounded-full bg-[color:var(--surface-2)] px-2.5 py-0.5 align-middle font-[Manrope] text-xs font-semibold tracking-normal text-[color:var(--accent)]">
                                Popular
                              </span>
                            )}
                          </span>
                          <Plus className={`mt-1 h-6 w-6 shrink-0 transition-transform duration-300 ${on ? 'rotate-45 text-[color:var(--accent)]' : 'text-[color:var(--muted)]'}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {on && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-[color:var(--muted)]">{f.a}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>

        {/* Contact band */}
        <div className="mt-24 overflow-hidden rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)]">
          <div className="flex flex-col items-start justify-between gap-6 p-8 sm:p-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="f-display text-3xl font-semibold sm:text-4xl">Still have questions?</h3>
              <p className="mt-3 text-lg text-[color:var(--muted)]">Can’t find what you’re looking for? Our support team is here to help.</p>
            </div>
            <Magnetic className="flex shrink-0 items-center gap-2 rounded-2xl bg-[color:var(--accent)] px-8 py-4 font-semibold text-[color:var(--accent-ink)]">
              <MessageCircle className="h-5 w-5" /> Contact support
            </Magnetic>
          </div>
          <div className="grid gap-px border-t border-[color:var(--line)] bg-[color:var(--line)] md:grid-cols-3">
            {CONTACT.map((c) => (
              <a key={c.label} href={c.href} className="group flex items-center gap-4 bg-[color:var(--surface)] p-6 transition-colors hover:bg-[color:var(--surface-2)]">
                <c.icon className="h-6 w-6 text-[color:var(--accent)] transition-transform group-hover:-translate-y-0.5" strokeWidth={1.7} />
                <span>
                  <span className="block font-semibold">{c.label}</span>
                  <span className="block text-sm text-[color:var(--muted)]">{c.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;