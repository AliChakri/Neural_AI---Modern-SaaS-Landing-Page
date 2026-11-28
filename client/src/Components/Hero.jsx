import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowRight, BarChart3, BookOpen, Bell, CalendarClock, Check, Database, FileText,
  Inbox, Mail, MessageSquare, PenLine, Play, ScanText, Send, ShieldCheck, Tags, UserCheck,
} from 'lucide-react';
import Magnetic from './Magnetic';

const EASE = [0.2, 0.8, 0.2, 1];

const FLOWS = [
  {
    prompt: 'When a support ticket arrives, sort it, draft a reply, and ask me before sending.',
    steps: [
      [Inbox, 'Ticket received', 'Inbox, 09:14'],
      [Tags, 'Classify', 'Billing, urgent'],
      [PenLine, 'Draft reply', '142 words'],
      [UserCheck, 'Your approval', 'Waiting for you'],
      [Send, 'Send', 'Delivered in 38 ms'],
    ],
  },
  {
    prompt: 'Every Monday, pull last week’s sales and post a summary to the team channel.',
    steps: [
      [CalendarClock, 'Monday 08:00', 'Weekly schedule'],
      [Database, 'Pull sales', '12,480 rows'],
      [FileText, 'Summarize', 'Revenue up 8.2%'],
      [BarChart3, 'Build chart', 'By region'],
      [MessageSquare, 'Post to team', 'Sent to #sales'],
    ],
  },
  {
    prompt: 'When an invoice arrives, read the totals, check them, and add it to the ledger.',
    steps: [
      [Mail, 'Invoice email', 'From a vendor'],
      [ScanText, 'Read totals', '$4,210.00'],
      [ShieldCheck, 'Validate', 'Matches PO-1182'],
      [BookOpen, 'Add to ledger', 'Entry created'],
      [Bell, 'Notify finance', 'Done'],
    ],
  },
];

const STATS = [
  { to: 50, suffix: 'K+', decimals: 0, label: 'Active users' },
  { to: 99.9, suffix: '%', decimals: 1, label: 'Uptime' },
  { to: 4.5, suffix: 'x', decimals: 1, label: 'Average ROI' },
];

/* One line of the headline, revealed from behind a mask */
const Line = ({ children, delay = 0, muted = false }) => (
  <span className="block overflow-hidden pb-[0.1em]">
    <motion.span
      className="block"
      style={muted ? { color: 'var(--muted)' } : undefined}
      initial={{ y: '108%' }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  </span>
);

const CountUp = ({ to, decimals, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref} className="tabular-nums">{v.toFixed(decimals)}{suffix}</span>;
};

const Node = ({ Icon, label, detail, state }) => {
  const idle = state === 'idle';
  const active = state === 'active';
  return (
    <motion.div
      animate={{ opacity: idle ? 0.4 : 1, y: idle ? 6 : 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`relative flex shrink-0 items-center gap-3 rounded-2xl border p-4 lg:w-[150px] lg:flex-col lg:items-start lg:gap-4 xl:w-[172px] ${idle ? 'border-dashed' : ''}`}
      style={{
        borderColor: active ? 'var(--accent)' : 'var(--line)',
        background: 'var(--bg)',
        boxShadow: active ? '0 0 0 4px var(--glow)' : 'none',
        transition: 'border-color .3s, box-shadow .3s',
      }}
    >
      <span
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors duration-300"
        style={{ background: idle ? 'var(--surface-2)' : 'var(--accent)', color: idle ? 'var(--muted)' : 'var(--accent-ink)' }}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="mt-0.5 block text-xs text-[color:var(--muted)]">{detail}</span>
      </span>
      {state === 'done' && <Check className="absolute right-3 top-3 h-4 w-4 text-[color:var(--signal)]" />}
    </motion.div>
  );
};

const Connector = ({ on }) => (
  <div className="relative ml-[37px] h-7 w-px bg-[color:var(--line)] lg:ml-0 lg:h-px lg:w-auto lg:flex-1" aria-hidden="true">
    <div className={`flow-fill absolute inset-0 bg-[color:var(--accent)] ${on ? 'on' : ''}`} />
    {on && <span className="packet" />}
  </div>
);

const Hero = ({ isDark }) => {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [step, setStep] = useState(0);
  const flow = FLOWS[idx];

  // Type the prompt, build the nodes one by one, hold, then move to the next workflow
  useEffect(() => {
    const timers = [];
    setTyped('');
    setStep(0);
    const text = FLOWS[idx].prompt;
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(t);
        let s = 0;
        const b = setInterval(() => {
          s += 1;
          setStep(s);
          if (s >= 5) {
            clearInterval(b);
            timers.push(setTimeout(() => setIdx((p) => (p + 1) % FLOWS.length), 3400));
          }
        }, 650);
        timers.push(b);
      }
    }, 26);
    timers.push(t);
    return () => timers.forEach((x) => { clearInterval(x); clearTimeout(x); });
  }, [idx]);

  // Soft light that trails the pointer
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const status = step === 0 ? (typed.length < flow.prompt.length ? 'Reading your prompt' : 'Planning') : step < 5 ? `Building ${step}/5` : 'Running live';

  return (
    <section id="top" onMouseMove={onMove} className="relative overflow-hidden px-4 pb-24 pt-36 sm:px-6 sm:pt-44 lg:px-8">
      <div className="nl-grid pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ x: sx, y: sy, marginLeft: -260, marginTop: -260, background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
      />

      <div className="relative mx-auto max-w-[1280px]">
        <motion.a
          href="#features"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
          className="group inline-flex items-center gap-2.5 rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] py-1.5 pl-3 pr-4 text-sm font-medium"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--signal)] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--signal)]" />
          </span>
          Automation 2.0 is live
          <ArrowRight className="h-4 w-4 text-[color:var(--muted)] transition-transform group-hover:translate-x-1" />
        </motion.a>

        <h1 className="f-display mt-8 font-semibold leading-[0.92]" style={{ fontSize: 'clamp(3rem, 10.5vw, 9rem)' }}>
          <Line delay={0.35}>Describe the work.</Line>
          <Line delay={0.5} muted>NeuralAI runs it.</Line>
        </h1>

        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
            className="max-w-xl text-lg leading-relaxed text-[color:var(--muted)] lg:col-span-6 lg:text-xl"
          >
            NeuralAI turns plain-language instructions into automations that read, decide, and act across your tools. You approve the steps that matter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1 }}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end"
          >
            <Magnetic className="group flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--accent)] px-7 py-4 font-semibold text-[color:var(--accent-ink)]">
              Start free trial
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Magnetic>
            <Magnetic className="group flex items-center justify-center gap-3 rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] px-7 py-4 font-semibold">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[color:var(--accent)] text-[color:var(--accent-ink)]">
                <Play className="h-3 w-3 translate-x-[1px] fill-current" />
              </span>
              Watch the 2-minute demo
            </Magnetic>
          </motion.div>
        </div>

        {/* Live workflow stage */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.1 }}
          className="spot mt-16 rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-4 sm:p-8"
        >
          <div className="flex items-center gap-4 rounded-2xl border border-[color:var(--line)] bg-[color:var(--bg)] px-4 py-3.5">
            <p className="min-h-[3rem] flex-1 text-sm leading-relaxed sm:min-h-0 sm:text-base">
              {typed}
              <span className="caret" aria-hidden="true" />
            </p>
            <span className="flex shrink-0 items-center gap-2 rounded-full border border-[color:var(--line)] px-3 py-1.5 text-xs font-semibold text-[color:var(--muted)]">
              <span className={`h-1.5 w-1.5 rounded-full ${step >= 5 ? 'bg-[color:var(--signal)]' : 'bg-[color:var(--accent)] animate-pulse'}`} />
              {status}
            </span>
          </div>

          <div key={idx} className="mt-8 flex flex-col lg:flex-row lg:items-center" aria-live="polite">
            {flow.steps.map(([Icon, label, detail], i) => (
              <React.Fragment key={label}>
                <Node
                  Icon={Icon}
                  label={label}
                  detail={detail}
                  state={i < step ? (i === step - 1 && step < 5 ? 'active' : 'done') : 'idle'}
                />
                {i < flow.steps.length - 1 && <Connector on={i + 1 < step} />}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Numbers */}
        <div className="mt-16 grid grid-cols-3 divide-x divide-[color:var(--line)] border-t border-[color:var(--line)]">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 pt-8 first:pl-0 sm:px-8">
              <div className="f-display text-4xl font-semibold sm:text-6xl">
                <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs text-[color:var(--muted)] sm:text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;