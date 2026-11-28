import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

// Counts from 0 to `to` the first time it scrolls into view
const CountUp = ({ to, decimals = 0, suffix = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export default CountUp;