import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import SectionHead from './SectionHead';

const EASE = [0.2, 0.8, 0.2, 1];
const SECONDS = 6;

const ITEMS = [
  {
    name: 'Sarah Johnson', role: 'CTO', company: 'TechCorp', metric: '300%', label: 'productivity increase',
    content: 'This AI tool transformed our workflow. We’ve seen a 300% increase in productivity and our team couldn’t be happier with the results.',
  },
  {
    name: 'Michael Chen', role: 'Founder', company: 'StartupX', metric: '450%', label: 'return on investment',
    content: 'The best investment we’ve made. ROI was visible within the first month. The platform is intuitive and powerful.',
  },
  {
    name: 'Emily Rodriguez', role: 'Product Manager', company: 'InnovateHub', metric: '99.9%', label: 'uptime',
    content: 'Intuitive, powerful, and scalable. Everything we needed in one platform. Customer support is exceptional too.',
  },
  {
    name: 'David Park', role: 'Engineering Lead', company: 'CodeWorks', metric: '85%', label: 'time saved',
    content: 'Seamless integration with our existing tools. The AI capabilities are next-generation and have changed how we work.',
  },
];

const PROOF = [
  ['10K+', 'happy customers'],
  ['4.9/5', 'average rating'],
  ['50+', 'industry awards'],
];

const initials = (n) => n.split(' ').map((w) => w[0]).join('');

const slide = {
  enter: (d) => ({ opacity: 0, x: d * 48 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
  exit: (d) => ({ opacity: 0, x: d * -48, transition: { duration: 0.25 } }),
};

const Testimonials = ({ isDark }) => {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(true);
  const N = ITEMS.length;
  const t = ITEMS[active];

  const go = (i, d) => {
    setDir(d ?? (i > active ? 1 : -1));
    setActive(((i % N) + N) % N);
  };

  return (
    <section id="testimonials" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead title="Loved by thousands of teams." desc="Join over 10,000 customers who have changed the way they work." />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="min-h-[20rem] lg:col-span-8">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure key={active} custom={dir} variants={slide} initial="enter" animate="center" exit="exit">
                <blockquote
                  className="f-display font-medium leading-[1.12]"
                  style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.25rem)' }}
                >
                  “{t.content}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[color:var(--accent)] text-sm font-bold text-[color:var(--accent-ink)]">
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-[color:var(--muted)]">{t.role}, {t.company}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-[color:var(--line)] lg:pl-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.1 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <div className="f-display font-semibold leading-none text-[color:var(--accent)]" style={{ fontSize: 'clamp(4rem, 8vw, 7rem)' }}>
                  {t.metric}
                </div>
                <div className="mt-3 text-[color:var(--muted)]">{t.label}</div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-2">
              <button onClick={() => go(active - 1, -1)} aria-label="Previous story" className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--line)] transition-colors hover:bg-[color:var(--surface-2)]">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button onClick={() => go(active + 1, 1)} aria-label="Next story" className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--line)] transition-colors hover:bg-[color:var(--surface-2)]">
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? 'Pause autoplay' : 'Resume autoplay'}
                className="ml-2 flex h-11 items-center gap-2 rounded-full border border-[color:var(--line)] px-4 text-sm font-semibold transition-colors hover:bg-[color:var(--surface-2)]"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {playing ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>
        </div>

        {/* People tabs with autoplay progress */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Customer stories">
          {ITEMS.map((p, i) => {
            const on = i === active;
            return (
              <button
                key={p.name}
                role="tab"
                aria-selected={on}
                onClick={() => go(i)}
                className="relative border-t border-[color:var(--line)] py-5 pr-4 text-left"
              >
                {on && (
                  <motion.span
                    key={`${active}-${playing}`}
                    className="absolute inset-x-0 -top-px h-[2px] origin-left bg-[color:var(--accent)]"
                    initial={{ scaleX: playing ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: playing ? SECONDS : 0.3, ease: 'linear' }}
                    onAnimationComplete={() => playing && go(active + 1, 1)}
                  />
                )}
                <span className="block font-semibold" style={{ color: on ? 'var(--text)' : 'var(--muted)' }}>{p.name}</span>
                <span className="block text-sm text-[color:var(--muted)]">{p.company}</span>
              </button>
            );
          })}
        </div>

        <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
          {PROOF.map(([v, l]) => (
            <div key={l} className="flex items-baseline gap-3">
              <dt className="f-display text-3xl font-semibold">{v}</dt>
              <dd className="text-[color:var(--muted)]">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Testimonials;