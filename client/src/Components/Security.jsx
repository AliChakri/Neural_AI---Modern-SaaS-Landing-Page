import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Eye, FileCheck, Lock, Server, Shield } from 'lucide-react';

const EASE = [0.2, 0.8, 0.2, 1];

const FEATURES = [
  { icon: Shield, title: 'Enterprise security', description: 'Bank-level encryption and security protocols' },
  { icon: Lock, title: 'Data privacy', description: 'GDPR and CCPA compliant with full data control' },
  { icon: Eye, title: 'Transparent operations', description: 'Full audit logs and activity monitoring' },
  { icon: FileCheck, title: 'SOC 2 certified', description: 'Independently verified security standards' },
  { icon: Server, title: '99.9% uptime', description: 'Redundant infrastructure and backups' },
  { icon: Award, title: 'ISO 27001', description: 'International security management certified' },
];

const CERTS = ['SOC 2', 'ISO 27001', 'GDPR', 'HIPAA', 'PCI DSS'];

const EVENTS = [
  'API key rotated',
  'Nightly backup completed',
  'New device login approved',
  'Data export requested',
  'Access policy updated',
  'Audit report generated',
  'Encryption keys verified',
];

const stamp = (offsetSeconds = 0) => new Date(Date.now() - offsetSeconds * 1000).toTimeString().slice(0, 8);

const AuditLog = () => {
  const n = useRef(3);
  const [rows, setRows] = useState(() =>
    [0, 1, 2].map((i) => ({ id: i, text: EVENTS[2 - i], time: stamp((3 - i) * 7) }))
  );

  useEffect(() => {
    const t = setInterval(() => {
      const id = n.current++;
      setRows((r) => [{ id, text: EVENTS[id % EVENTS.length], time: stamp() }, ...r].slice(0, 4));
    }, 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)]">
      <div className="flex items-center justify-between border-b border-[color:var(--line)] px-5 py-3.5">
        <span className="text-sm font-semibold">Audit log</span>
        <span className="flex items-center gap-2 text-xs font-semibold text-[color:var(--signal)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--signal)] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--signal)]" />
          </span>
          Live
        </span>
      </div>
      <ul className="h-[11.5rem] overflow-hidden" aria-live="off">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map((r) => (
            <motion.li
              key={r.id}
              layout
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex items-center justify-between gap-4 border-b border-[color:var(--line)] px-5 py-3 text-sm last:border-b-0"
            >
              <span>{r.text}</span>
              <span className="tabular-nums text-xs text-[color:var(--muted)]">{r.time}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
};

const Security = ({ isDark }) => (
  <section id="security" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
    <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-12 lg:gap-16">
      {/* Intro */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="f-display text-4xl font-semibold leading-[1] sm:text-6xl"
          >
            Your data stays yours.
          </motion.h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[color:var(--muted)]">
            Industry-leading practices and independent certifications, with every action recorded so you can see exactly what happened.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {CERTS.map((c) => (
              <li key={c} className="rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-2 text-sm font-semibold">
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <AuditLog />
          </div>
        </div>
      </div>

      {/* Feature grid */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        className="grid grid-cols-1 gap-px self-start overflow-hidden rounded-3xl border border-[color:var(--line)] bg-[color:var(--line)] sm:grid-cols-2 lg:col-span-7"
      >
        {FEATURES.map((f) => (
          <motion.div
            key={f.title}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
            className="group flex min-h-[14rem] flex-col justify-between bg-[color:var(--surface)] p-8 transition-colors hover:bg-[color:var(--surface-2)]"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] text-[color:var(--signal)] transition-transform duration-300 group-hover:-translate-y-1">
              <f.icon className="h-6 w-6" strokeWidth={1.7} />
            </span>
            <div>
              <h3 className="f-display text-2xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-[color:var(--muted)]">{f.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Security;