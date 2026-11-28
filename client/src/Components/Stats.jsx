import React from 'react';
import { motion } from 'framer-motion';
import { Award, Globe, TrendingUp, Users } from 'lucide-react';
import CountUp from './CountUp';

const EASE = [0.2, 0.8, 0.2, 1];

const STATS = [
  { icon: Users, to: 50, suffix: 'K+', label: 'Active users' },
  { icon: Globe, to: 120, suffix: '+', label: 'Countries' },
  { icon: Award, to: 99.9, suffix: '%', decimals: 1, label: 'Uptime' },
  { icon: TrendingUp, to: 4.5, suffix: 'x', decimals: 1, label: 'Average ROI' },
];

const Stats = ({ isDark }) => (
  <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      className="mx-auto grid max-w-[1280px] grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[color:var(--line)] bg-[color:var(--line)] lg:grid-cols-4"
    >
      {STATS.map((s) => (
        <motion.div
          key={s.label}
          variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
          className="flex min-h-[14rem] flex-col justify-between bg-[color:var(--surface)] p-6 sm:p-8"
        >
          <s.icon className="h-6 w-6 text-[color:var(--accent)]" strokeWidth={1.7} />
          <div>
            <div className="f-display font-semibold leading-none" style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)' }}>
              <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
            </div>
            <div className="mt-3 text-[color:var(--muted)]">{s.label}</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </section>
);

export default Stats;