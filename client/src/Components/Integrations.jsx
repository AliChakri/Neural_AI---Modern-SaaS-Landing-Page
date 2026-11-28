import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Code, Cpu, Database, Globe, Smartphone } from 'lucide-react';
import SectionHead from './SectionHead';

const EASE = [0.2, 0.8, 0.2, 1];

const INTEGRATIONS = [
  { icon: Code, name: 'REST API', desc: 'Call from anywhere' },
  { icon: Smartphone, name: 'Mobile SDKs', desc: 'iOS and Android' },
  { icon: Globe, name: 'Webhooks', desc: 'React to events' },
  { icon: Database, name: 'Databases', desc: 'Read and write' },
  { icon: Cloud, name: 'Cloud storage', desc: 'Files and buckets' },
  { icon: Cpu, name: 'IoT devices', desc: 'Stream sensor data' },
];

const PARTNERS = ['Stripe', 'Shopify', 'Salesforce', 'Slack', 'Google', 'Microsoft', 'AWS', 'Notion'];

const Row = ({ reverse = false, duration = 40 }) => (
  <div className="marquee fade-x overflow-hidden">
    <div className="marquee-track" style={{ animationDirection: reverse ? 'reverse' : 'normal', animationDuration: `${duration}s` }}>
      {[...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS].map((p, i) => (
        <span
          key={i}
          className="f-display mx-8 shrink-0 text-4xl font-semibold text-[color:var(--muted)] opacity-60 transition-all duration-300 hover:text-[color:var(--text)] hover:opacity-100 sm:mx-12 sm:text-6xl"
        >
          {p}
        </span>
      ))}
    </div>
  </div>
);

const Integrations = ({ isDark }) => (
  <section className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
    <div className="mx-auto max-w-[1280px]">
      <SectionHead title="Connects to the tools you already use." desc="Plug NeuralAI into your stack with APIs, SDKs, and pre-built connectors." />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[color:var(--line)] bg-[color:var(--line)] md:grid-cols-3 lg:grid-cols-6"
      >
        {INTEGRATIONS.map((it) => (
          <div key={it.name} className="group flex min-h-[10rem] flex-col justify-between bg-[color:var(--surface)] p-6 transition-colors hover:bg-[color:var(--surface-2)]">
            <it.icon className="h-8 w-8 text-[color:var(--accent)] transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.6} />
            <div>
              <p className="font-semibold">{it.name}</p>
              <p className="mt-1 text-sm text-[color:var(--muted)]">{it.desc}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <div className="mt-24">
        <p className="mb-10 text-lg text-[color:var(--muted)]">Trusted by teams at leading companies</p>
        <div className="space-y-6">
          <Row duration={45} />
          <Row reverse duration={55} />
        </div>
      </div>
    </div>
  </section>
);

export default Integrations;