import React from 'react';
import { motion } from 'framer-motion';
import { Check, Cpu, Database, Lock, TrendingUp } from 'lucide-react';

const EASE = [0.2, 0.8, 0.2, 1];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

const Card = ({ className = '', children }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      variants={item}
      onMouseMove={onMove}
      className={`spot overflow-hidden rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-7 sm:p-9 ${className}`}
    >
      {children}
    </motion.div>
  );
};

const Heading = ({ title, desc, figure, caption }) => (
  <div className="flex items-start justify-between gap-6">
    <div className="max-w-sm">
      <h3 className="f-display text-2xl font-semibold sm:text-3xl">{title}</h3>
      <p className="mt-3 leading-relaxed text-[color:var(--muted)]">{desc}</p>
    </div>
    <div className="shrink-0 text-right">
      <div className="f-display text-3xl font-semibold text-[color:var(--accent)] sm:text-4xl">{figure}</div>
      <div className="mt-1 text-xs text-[color:var(--muted)]">{caption}</div>
    </div>
  </div>
);

/* ---------- Visuals ---------- */

const LearningCurve = () => (
  <svg viewBox="0 0 480 150" className="mt-8 w-full" role="img" aria-label="Accuracy rising over twelve weeks">
    <defs>
      <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="var(--accent)" stopOpacity="0.28" />
        <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
      </linearGradient>
    </defs>
    {[30, 70, 110].map((y) => (
      <line key={y} x1="0" x2="480" y1={y} y2={y} stroke="var(--line)" strokeDasharray="2 6" />
    ))}
    <motion.path
      d="M0 138 C60 136 90 118 140 94 S250 38 320 26 S430 12 480 10 L480 150 L0 150 Z"
      fill="url(#curveFill)"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.8 }}
    />
    <motion.path
      d="M0 138 C60 136 90 118 140 94 S250 38 320 26 S430 12 480 10"
      fill="none"
      stroke="var(--accent)"
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.2 }}
    />
    <motion.circle
      cx="480" cy="10" r="5" fill="var(--signal)"
      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.9 }}
    />
    <text x="0" y="146" fontSize="10" fill="var(--muted)">Week 1</text>
    <text x="440" y="146" fontSize="10" fill="var(--muted)">Week 12</text>
  </svg>
);

const Bar = ({ label, value, width, strong }) => (
  <div>
    <div className="mb-2 flex justify-between text-sm">
      <span className={strong ? 'font-semibold' : 'text-[color:var(--muted)]'}>{label}</span>
      <span className="tabular-nums text-[color:var(--muted)]">{value}</span>
    </div>
    <div className="h-3 overflow-hidden rounded-full bg-[color:var(--surface-2)]">
      <motion.div
        className="h-full rounded-full"
        style={{ background: strong ? 'var(--accent)' : 'var(--line)' }}
        initial={{ width: 0 }}
        whileInView={{ width }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE, delay: strong ? 0.5 : 0.2 }}
      />
    </div>
  </div>
);

const Speed = () => (
  <div className="mt-8 space-y-5">
    <Bar label="Typical pipeline" value="1,200 ms" width="100%" />
    <Bar label="NeuralAI" value="48 ms" width="7%" strong />
  </div>
);

const CERTS = ['SOC 2 Type II', 'ISO 27001', 'Zero-trust access', 'Bank-level encryption'];

const Compliance = () => (
  <ul className="mt-8 space-y-3">
    {CERTS.map((c, i) => (
      <motion.li
        key={c}
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.3 + i * 0.12 }}
        className="flex items-center gap-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] px-4 py-3 text-sm font-medium"
      >
        <span className="grid h-5 w-5 place-items-center rounded-full bg-[color:var(--signal)] text-[color:var(--accent-ink)]">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
        {c}
      </motion.li>
    ))}
  </ul>
);

const REGIONS = [
  { x: 20, y: 36, l: 'New York' }, { x: 31, y: 70, l: 'São Paulo' }, { x: 47, y: 28, l: 'London' },
  { x: 55, y: 58, l: 'Nairobi' }, { x: 66, y: 40, l: 'Dubai' }, { x: 80, y: 54, l: 'Singapore' }, { x: 89, y: 78, l: 'Sydney' },
];
const ROUTES = [[0, 2], [2, 4], [4, 5], [2, 3], [5, 6], [0, 1]];

const Network = () => (
  <div
    className="relative mt-8 h-52 overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--bg)]"
    style={{ backgroundImage: 'radial-gradient(var(--line) 1.2px, transparent 1.2px)', backgroundSize: '18px 18px' }}
  >
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {ROUTES.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={REGIONS[a].x} y1={REGIONS[a].y} x2={REGIONS[b].x} y2={REGIONS[b].y}
          stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1" vectorEffect="non-scaling-stroke" className="dash-flow" />
      ))}
    </svg>
    {REGIONS.map((r, i) => (
      <div key={r.l} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--signal)] opacity-60" style={{ animationDelay: `${i * 0.3}s` }} />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-[color:var(--signal)]" />
        </span>
        <span className="absolute left-4 top-1/2 hidden -translate-y-1/2 whitespace-nowrap text-[11px] font-medium text-[color:var(--muted)] sm:block">{r.l}</span>
      </div>
    ))}
  </div>
);

const EXTRAS = [
  { icon: Cpu, label: 'Real-time processing' },
  { icon: Database, label: 'Smart caching' },
  { icon: Lock, label: 'Zero-trust security' },
  { icon: TrendingUp, label: 'Auto scaling' },
];

const Features = ({ isDark }) => (
  <section id="features" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
    <div className="mx-auto max-w-[1280px]">
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="f-display text-4xl font-semibold leading-[1] sm:text-6xl lg:col-span-7 lg:text-7xl"
        >
          Built to run the work, not just talk about it.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="text-lg leading-relaxed text-[color:var(--muted)] lg:col-span-4 lg:col-start-9"
        >
          Everything you need to build, deploy, and scale AI-powered applications, from the first prototype to millions of runs a day.
        </motion.p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.12 }}
        className="mt-14 grid gap-5 lg:grid-cols-12"
      >
        <Card className="lg:col-span-7">
          <Heading title="AI-powered" desc="Models that adapt and learn from your data, so every run is a little better than the last." figure="99.9%" caption="accuracy" />
          <LearningCurve />
        </Card>

        <Card className="lg:col-span-5">
          <Heading title="Lightning fast" desc="Process millions of data points in milliseconds." figure="<50ms" caption="response" />
          <Speed />
        </Card>

        <Card className="lg:col-span-5">
          <Heading title="Enterprise security" desc="Certified controls, built in from day one." figure="SOC 2" caption="certified" />
          <Compliance />
        </Card>

        <Card className="lg:col-span-7">
          <Heading title="Global scale" desc="Deploy worldwide instantly with CDN and edge computing." figure="150+" caption="countries" />
          <Network />
        </Card>
      </motion.div>

      <div className="marquee fade-x mt-14 overflow-hidden border-y border-[color:var(--line)] py-6" aria-label="More capabilities">
        <div className="marquee-track">
          {[...EXTRAS, ...EXTRAS, ...EXTRAS, ...EXTRAS].map((e, i) => (
            <div key={i} className="mx-8 flex shrink-0 items-center gap-3 text-lg font-medium">
              <e.icon className="h-5 w-5 text-[color:var(--accent)]" />
              {e.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Features;