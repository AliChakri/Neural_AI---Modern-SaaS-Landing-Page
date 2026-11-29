import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Magnetic from './Magnetic';

const EASE = [0.2, 0.8, 0.2, 1];

const Line = ({ children, delay = 0, muted = false }) => (
  <span className="block overflow-hidden pb-[0.1em]">
    <motion.span
      className="block"
      style={muted ? { color: 'var(--muted)' } : undefined}
      initial={{ y: '108%' }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  </span>
);

const CTA = ({ isDark }) => {
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div
        onMouseMove={onMove}
        className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[2rem] border border-[color:var(--line)] bg-[color:var(--surface)] px-6 py-20 sm:px-14 sm:py-28"
      >
        <div className="nl-grid pointer-events-none absolute inset-0" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[520px] w-[520px] rounded-full blur-3xl"
          style={{ x: sx, y: sy, marginLeft: -260, marginTop: -260, background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
        />

        <div className="relative">
          <h2 className="f-display font-semibold leading-[0.95]" style={{ fontSize: 'clamp(2.75rem, 8vw, 7rem)' }}>
            <Line>Ready to transform</Line>
            <Line delay={0.12} muted>your business?</Line>
          </h2>

          <p className="mt-8 max-w-xl text-lg text-[color:var(--muted)] sm:text-xl">
            Join thousands of companies already running their work on NeuralAI.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="group flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--accent)] px-8 py-4 text-lg font-semibold text-[color:var(--accent-ink)]">
              Start your free trial
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Magnetic>
            <Magnetic className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--bg)] px-8 py-4 text-lg font-semibold">
              Contact sales
            </Magnetic>
          </div>
          <p className="mt-5 text-sm text-[color:var(--muted)]">14-day free trial. No credit card required.</p>
        </div>
      </div>
    </section>
  );
};

export default CTA;