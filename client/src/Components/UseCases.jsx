import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Briefcase, GraduationCap, Heart, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import SectionHead from './SectionHead';
import Magnetic from './Magnetic';

const EASE = [0.2, 0.8, 0.2, 1];

const CASES = [
  {
    icon: ShoppingCart, title: 'E-commerce', company: 'Amazon', stats: '45% increase in sales',
    description: 'Personalize shopping experiences and optimize inventory management with AI-driven insights.',
    details: ['Smart product recommendations', 'Dynamic pricing optimization', 'Inventory forecasting', 'Customer behavior analysis'],
  },
  {
    icon: Briefcase, title: 'Enterprise', company: 'Microsoft', stats: '60% cost reduction',
    description: 'Streamline operations, automate workflows, and make data-driven decisions at scale.',
    details: ['Process automation', 'Workflow optimization', 'Predictive analytics', 'Resource allocation'],
  },
  {
    icon: GraduationCap, title: 'Education', company: 'Coursera', stats: '3x engagement boost',
    description: 'Create adaptive learning experiences and track student progress with intelligent analytics.',
    details: ['Personalized learning paths', 'Progress tracking', 'Performance analytics', 'Content recommendations'],
  },
  {
    icon: Heart, title: 'Healthcare', company: 'Mayo Clinic', stats: '50% faster diagnoses',
    description: 'Improve patient care with predictive analytics and automated administrative tasks.',
    details: ['Diagnostic assistance', 'Patient monitoring', 'Treatment optimization', 'Administrative automation'],
  },
  {
    icon: TrendingUp, title: 'Marketing', company: 'HubSpot', stats: '200% ROI improvement',
    description: 'Optimize campaigns, predict trends, and maximize ROI with AI-powered marketing tools.',
    details: ['Campaign optimization', 'Audience targeting', 'Trend prediction', 'Performance tracking'],
  },
  {
    icon: Users, title: 'SaaS products', company: 'Salesforce', stats: '35% less churn',
    description: 'Enhance user experience with intelligent features and reduce churn with predictive models.',
    details: ['User behavior analysis', 'Churn prediction', 'Feature optimization', 'Engagement tracking'],
  },
];

const UseCases = ({ isDark }) => {
  const [sel, setSel] = useState(0);
  const c = CASES[sel];
  const [num, ...rest] = c.stats.split(' ');

  return (
    <section id="use-cases" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead
          title="Built for every industry."
          desc="Powerful AI solutions tailored to the way your industry actually works."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-16">
          {/* Industry list: pills on mobile, large rows on desktop */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:col-span-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0" role="tablist" aria-label="Industries">
            {CASES.map((k, i) => {
              const on = i === sel;
              return (
                <button
                  key={k.title}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setSel(i)}
                  onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setSel(i)}
                  className={`relative flex shrink-0 items-center justify-between rounded-full border px-5 py-2.5 text-left transition-colors lg:rounded-none lg:border-0 lg:border-t lg:bg-transparent lg:px-6 lg:py-6 ${
                    on
                      ? 'border-transparent bg-[color:var(--accent)] text-[color:var(--accent-ink)] lg:text-[color:var(--text)]'
                      : 'border-[color:var(--line)] text-[color:var(--muted)] lg:border-[color:var(--line)] hover:text-[color:var(--text)]'
                  } ${i === CASES.length - 1 ? 'lg:border-b' : ''}`}
                >
                  {on && (
                    <motion.span
                      layoutId="uc-bar"
                      className="absolute inset-y-0 left-0 hidden w-[3px] bg-[color:var(--accent)] lg:block"
                      transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    />
                  )}
                  <span className="f-display whitespace-nowrap text-base font-semibold lg:text-3xl">{k.title}</span>
                  <ArrowRight className={`hidden h-5 w-5 transition-all lg:block ${on ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7">
            <div className="spot min-h-[30rem] overflow-hidden rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-7 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={sel}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex h-full flex-col"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[color:var(--accent)] text-[color:var(--accent-ink)]">
                      <c.icon className="h-7 w-7" />
                    </span>
                    <span className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-semibold text-[color:var(--muted)]">{c.company}</span>
                  </div>

                  <div className="mt-10 flex items-baseline gap-3">
                    <span className="f-display text-6xl font-semibold text-[color:var(--accent)] sm:text-7xl">{num}</span>
                    <span className="text-lg text-[color:var(--muted)]">{rest.join(' ')}</span>
                  </div>

                  <p className="mt-6 max-w-lg text-xl leading-relaxed">{c.description}</p>

                  <ul className="mt-8 grid gap-3 border-t border-[color:var(--line)] pt-8 sm:grid-cols-2">
                    {c.details.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--signal)]" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <a href="#" className="group mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-[color:var(--accent)]">
                    View case study
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-8 rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-8 sm:p-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h3 className="f-display text-3xl font-semibold sm:text-4xl">Don’t see your industry?</h3>
            <p className="mt-3 text-lg text-[color:var(--muted)]">
              The platform is flexible and can be customized for any industry. Tell us what you need.
            </p>
          </div>
          <Magnetic className="group flex shrink-0 items-center gap-2 rounded-2xl bg-[color:var(--accent)] px-8 py-4 font-semibold text-[color:var(--accent-ink)]">
            Talk to our team
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Magnetic>
        </div>
      </div>
    </section>
  );
};

export default UseCases;