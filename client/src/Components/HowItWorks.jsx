import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock } from 'lucide-react';
import SectionHead from './SectionHead';
import Magnetic from './Magnetic';

const EASE = [0.2, 0.8, 0.2, 1];
const DURATION = 5; // seconds per step

const STEPS = [
  {
    title: 'Connect your data',
    description: 'Integrate with your existing tools in minutes with our simple API or pre-built connectors.',
    features: ['One-click integration', 'Pre-built connectors', 'Secure API'],
    time: '2 minutes',
  },
  {
    title: 'AI processes everything',
    description: 'Our AI analyzes your data in real time and learns from patterns automatically.',
    features: ['Real-time analysis', 'Pattern recognition', 'Auto-learning'],
    time: 'Instant',
  },
  {
    title: 'Get instant insights',
    description: 'Receive actionable insights and automated recommendations to optimize your workflow.',
    features: ['Smart recommendations', 'Visual dashboards', 'Custom alerts'],
    time: 'Real-time',
  },
  {
    title: 'Scale and grow',
    description: 'Watch productivity climb as the AI keeps improving and adapting to your needs.',
    features: ['Auto-optimization', 'Continuous learning', 'Performance tracking'],
    time: 'Ongoing',
  },
];

/* ---------- Step visuals ---------- */

const Connect = () => (
  <div className="space-y-3">
    {['Support inbox', 'CRM', 'Data warehouse', 'Team chat'].map((n, i) => (
      <motion.div
        key={n}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.12, duration: 0.5, ease: EASE }}
        className="flex items-center justify-between rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] px-4 py-3.5"
      >
        <span className="text-sm font-medium">{n}</span>
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.25 }}
          className="flex items-center gap-1.5 text-xs font-semibold text-[color:var(--signal)]"
        >
          <Check className="h-3.5 w-3.5" /> Connected
        </motion.span>
      </motion.div>
    ))}
  </div>
);

const Process = () => (
  <div className="space-y-5">
    {[['Invoices', 92], ['Support tickets', 78], ['Orders', 64]].map(([n, w], i) => (
      <div key={n}>
        <div className="mb-2 flex justify-between text-sm">
          <span className="font-medium">{n}</span>
          <span className="text-[color:var(--muted)]">Analyzing</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[color:var(--surface-2)]">
          <motion.div
            className="h-full rounded-full bg-[color:var(--accent)]"
            initial={{ width: 0 }}
            animate={{ width: `${w}%` }}
            transition={{ duration: 1.4, delay: i * 0.2, ease: EASE }}
          />
        </div>
      </div>
    ))}
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      className="rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] p-4 text-sm"
    >
      <span className="f-display mr-2 text-3xl font-semibold text-[color:var(--accent)]">128</span>
      patterns found so far
    </motion.div>
  </div>
);

const Insights = () => (
  <div>
    <div className="flex h-36 items-end gap-3">
      {[38, 52, 44, 70, 62, 88, 100].map((h, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-t-lg bg-[color:var(--accent)]"
          style={{ opacity: 0.25 + (i / 6) * 0.75 }}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
        />
      ))}
    </div>
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="mt-6 rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] p-4"
    >
      <p className="text-sm font-semibold">Recommendation</p>
      <p className="mt-1 text-sm text-[color:var(--muted)]">Review tickets in the morning. Replies go out 31% faster.</p>
    </motion.div>
  </div>
);

const Scale = () => (
  <div>
    <div className="flex items-end justify-between">
      <div>
        <div className="f-display text-5xl font-semibold">48,200</div>
        <div className="mt-1 text-sm text-[color:var(--muted)]">automation runs this month</div>
      </div>
      <span className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-semibold text-[color:var(--signal)]">Up 4.5x</span>
    </div>
    <svg viewBox="0 0 400 130" className="mt-6 w-full" aria-hidden="true">
      <motion.path
        d="M0 120 C60 118 100 108 150 90 S250 50 300 30 S370 10 400 6"
        fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: 'easeInOut' }}
      />
      <motion.circle cx="400" cy="6" r="5" fill="var(--signal)" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.6 }} />
    </svg>
  </div>
);

const VISUALS = [Connect, Process, Insights, Scale];

const HowItWorks = ({ isDark }) => {
  const [active, setActive] = useState(0);
  const Visual = VISUALS[active];

  return (
    <section id="resources" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead
          title="From first connection to full automation in four steps."
          desc="Get started in minutes, not hours. A streamlined process that makes AI accessible to everyone."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <ol className="lg:col-span-5">
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="relative border-t border-[color:var(--line)] last:border-b">
                  <button onClick={() => setActive(i)} aria-current={on ? 'step' : undefined} className="flex w-full gap-5 py-6 text-left">
                    <span className="f-display w-8 text-2xl" style={{ color: on ? 'var(--accent)' : 'var(--muted)' }}>{i + 1}</span>
                    <span className="flex-1">
                      <span className="f-display block text-2xl font-semibold sm:text-3xl" style={{ color: on ? 'var(--text)' : 'var(--muted)', transition: 'color .3s' }}>
                        {s.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="block overflow-hidden"
                          >
                            <span className="block pt-3 leading-relaxed text-[color:var(--muted)]">{s.description}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                  {on && (
                    <motion.span
                      key={active}
                      className="absolute inset-x-0 -top-px h-[2px] origin-left bg-[color:var(--accent)]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: DURATION, ease: 'linear' }}
                      onAnimationComplete={() => setActive((a) => (a + 1) % STEPS.length)}
                    />
                  )}
                </li>
              );
            })}
          </ol>

          <div className="lg:col-span-7">
            <div className="spot flex min-h-[28rem] flex-col rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="f-display text-xl font-semibold">{STEPS[active].title}</span>
                <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-semibold text-[color:var(--muted)]">
                  <Clock className="h-3 w-3" /> {STEPS[active].time}
                </span>
              </div>

              <div className="flex-1 py-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Visual />
                  </motion.div>
                </AnimatePresence>
              </div>

              <ul className="flex flex-wrap gap-2 border-t border-[color:var(--line)] pt-5">
                {STEPS[active].features.map((f) => (
                  <li key={f} className="flex items-center gap-2 rounded-full bg-[color:var(--surface-2)] px-3 py-1.5 text-xs font-medium">
                    <Check className="h-3 w-3 text-[color:var(--signal)]" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <Magnetic className="group flex items-center gap-2 rounded-2xl bg-[color:var(--accent)] px-8 py-4 font-semibold text-[color:var(--accent-ink)]">
            Start your journey
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Magnetic>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;