import React, { useEffect, useRef, useState } from 'react';
import { animate, motion } from 'framer-motion';
import { ArrowRight, Check, Crown, Shield, Users, X, Zap } from 'lucide-react';
import SectionHead from './SectionHead';

const EASE = [0.2, 0.8, 0.2, 1];

const PLANS = [
  {
    name: 'Starter', icon: Zap, monthly: 29, annual: 24, desc: 'Perfect for small teams and startups',
    features: [
      ['10,000 API calls/mo', true], ['Basic analytics dashboard', true], ['Email support (48h)', true],
      ['1 team member', true], ['Community access', true], ['Advanced analytics', false], ['Priority support', false],
    ],
  },
  {
    name: 'Pro', icon: Crown, monthly: 99, annual: 79, desc: 'For growing businesses that need more', popular: true,
    features: [
      ['100,000 API calls/mo', true], ['Advanced analytics & insights', true], ['Priority support (4h)', true],
      ['5 team members', true], ['Custom integrations', true], ['Advanced AI models', true],
      ['Webhook support', true], ['White-label options', true],
    ],
  },
  {
    name: 'Enterprise', icon: Users, desc: 'Tailored solutions for large organizations',
    features: [
      ['Unlimited API calls', true], ['Custom analytics dashboard', true], ['24/7 dedicated support', true],
      ['Unlimited team members', true], ['SLA guarantee (99.99%)', true], ['Custom development', true],
      ['On-premise deployment', true], ['Dedicated account manager', true],
    ],
  },
];

const Price = ({ value }) => {
  const [v, setV] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    const c = animate(prev.current, value, { duration: 0.6, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) });
    prev.current = value;
    return () => c.stop();
  }, [value]);
  return <span className="tabular-nums">{v}</span>;
};

// The featured plan flips the palette locally by overriding the tokens
const featuredVars = {
  '--text': 'var(--accent-ink)',
  '--muted': 'color-mix(in srgb, var(--accent-ink) 72%, transparent)',
  '--line': 'color-mix(in srgb, var(--accent-ink) 22%, transparent)',
};

const Pricing = ({ isDark }) => {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead title="Simple pricing that grows with you." desc="Transparent plans with no hidden fees. Change or cancel whenever you like." />

        {/* Billing toggle */}
        <div className="mt-12 flex items-center gap-4">
          <div role="radiogroup" aria-label="Billing period" className="relative flex rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] p-1">
            {[['Monthly', false], ['Annual', true]].map(([label, val]) => {
              const on = annual === val;
              return (
                <button
                  key={label}
                  role="radio"
                  aria-checked={on}
                  onClick={() => setAnnual(val)}
                  className="relative rounded-full px-6 py-2 text-sm font-semibold transition-colors"
                  style={{ color: on ? 'var(--accent-ink)' : 'var(--muted)' }}
                >
                  {on && (
                    <motion.span layoutId="bill-pill" className="absolute inset-0 rounded-full bg-[color:var(--accent)]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">{label}</span>
                </button>
              );
            })}
          </div>
          <span className="text-sm font-semibold text-[color:var(--signal)]">Save 20% with annual billing</span>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="mt-10 grid items-stretch gap-5 md:grid-cols-3"
        >
          {PLANS.map((p) => {
            const custom = p.monthly == null;
            const price = annual ? p.annual : p.monthly;
            const pop = !!p.popular;
            return (
              <motion.div
                key={p.name}
                variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
                style={pop ? { ...featuredVars, background: 'var(--accent)', color: 'var(--accent-ink)' } : undefined}
                className={`spot relative flex flex-col rounded-3xl border p-8 ${pop ? 'border-transparent' : 'border-[color:var(--line)] bg-[color:var(--surface)]'}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-2xl"
                    style={pop ? { background: 'var(--accent-ink)', color: 'var(--accent)' } : { background: 'var(--surface-2)', color: 'var(--accent)' }}
                  >
                    <p.icon className="h-6 w-6" />
                  </span>
                  {pop && (
                    <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'var(--accent-ink)', color: 'var(--accent)' }}>
                      Most popular
                    </span>
                  )}
                </div>

                <h3 className="f-display mt-6 text-3xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-[color:var(--muted)]">{p.desc}</p>

                <div className="mt-8 flex items-baseline gap-2">
                  {custom ? (
                    <span className="f-display text-6xl font-semibold">Custom</span>
                  ) : (
                    <>
                      <span className="f-display text-6xl font-semibold">$<Price value={price} /></span>
                      <span className="text-[color:var(--muted)]">/month</span>
                    </>
                  )}
                </div>
                <p className="mt-2 h-5 text-sm text-[color:var(--muted)]">
                  {custom ? 'Talk to us about volume pricing' : annual ? `Billed yearly, was $${p.monthly}/month` : 'Billed monthly'}
                </p>

                <ul className="my-8 flex-1 space-y-3 border-t border-[color:var(--line)] pt-8">
                  {p.features.map(([text, ok]) => (
                    <li key={text} className="flex items-start gap-3 text-sm" style={{ opacity: ok ? 1 : 0.45 }}>
                      {ok ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: pop ? 'var(--text)' : 'var(--signal)' }} strokeWidth={2.6} />
                      ) : (
                        <X className="mt-0.5 h-4 w-4 shrink-0" />
                      )}
                      <span className={ok ? '' : 'line-through'}>{text}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-semibold transition-transform active:scale-[0.97]"
                  style={pop ? { background: 'var(--accent-ink)', color: 'var(--accent)' } : { border: '1px solid var(--line)', background: 'var(--bg)' }}
                >
                  {custom ? 'Contact sales' : 'Get started'}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-3 text-sm font-medium text-[color:var(--muted)]">
          <span className="flex items-center gap-2"><Shield className="h-5 w-5 text-[color:var(--signal)]" /> 30-day money-back guarantee</span>
          <span className="flex items-center gap-2"><Check className="h-5 w-5 text-[color:var(--signal)]" /> No credit card required</span>
        </div>
      </div>
    </section>
  );
};

export default Pricing;