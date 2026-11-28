import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.2, 0.8, 0.2, 1];

// Left-aligned headline with an optional supporting paragraph on the right
const SectionHead = ({ title, desc }) => (
  <div className="grid items-end gap-6 lg:grid-cols-12">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="f-display text-4xl font-semibold leading-[1] sm:text-6xl lg:col-span-7 lg:text-7xl"
    >
      {title}
    </motion.h2>
    {desc && (
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        className="text-lg leading-relaxed text-[color:var(--muted)] lg:col-span-4 lg:col-start-9"
      >
        {desc}
      </motion.p>
    )}
  </div>
);

export default SectionHead;