import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from './LandingPage';
import { Logo } from './Components/NavBar';
import './landing.css';

const CURTAIN = [0.76, 0, 0.24, 1];

const statusFor = (p) =>
  p < 33 ? 'Initializing AI engine' : p < 66 ? 'Loading neural networks' : p < 100 ? 'Preparing your workspace' : 'Ready';

function App() {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false); // mounts the page under the curtain
  const [loading, setLoading] = useState(true); // curtain visible

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(100);
      setReady(true);
      setLoading(false);
      return;
    }
    const start = performance.now();
    const duration = 2000;
    let raf;
    let done;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setReady(true);
        done = setTimeout(() => setLoading(false), 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <div className="w-full min-h-screen">
      {ready && <LandingPage />}

      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.95, ease: CURTAIN }}
            className="f-display fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden p-6 sm:p-10"
            style={{ background: '#070a14', color: '#edf0fa' }}
            role="status"
            aria-label="Loading"
          >
            <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Logo size={36} />
                <span className="text-2xl font-semibold">NeuralAI</span>
              </div>
              <span className="text-sm font-medium" style={{ color: '#8c95b2', fontFamily: 'Manrope, sans-serif' }}>
                {statusFor(progress)}
              </span>
            </motion.div>

            <motion.div exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.4 }}>
              <div
                className="font-semibold leading-[0.8] tabular-nums"
                style={{ fontSize: 'clamp(7rem, 26vw, 26rem)' }}
              >
                {String(progress).padStart(2, '0')}
                <span style={{ color: '#8794ff' }}>%</span>
              </div>
            </motion.div>

            <div className="absolute inset-x-0 bottom-0 h-1" style={{ background: 'rgba(150,165,255,.14)' }}>
              <div
                className="h-full origin-left"
                style={{ background: '#8794ff', transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;