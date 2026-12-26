import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';

interface OpeningScreenProps {
  onEnter: () => void;
}

const STATEMENTS = [
  'Every life has a story...',
  'Some stories become memories.',
  'Some memories become moments we treasure forever.',
  'And today, we celebrate someone who makes life a little more special.',
];

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ onEnter }) => {
  // Phases: 0..3 statements, 4 -> date (27 · 12 · 2004), 5 -> final reveal + CTA
  const [phase, setPhase] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timings = [2400, 2600, 3000, 3400, 2500];
    if (phase >= 5) return;
    const timer = window.setTimeout(() => {
      setPhase((prev) => prev + 1);
    }, timings[phase] ?? 2600);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      onEnter();
    }, 820);
  };

  const skipToFinal = () => {
    setPhase(5);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Opening birthday film sequence"
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.03 : 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#08090B]/58 px-6 text-center backdrop-blur-[10px]"
    >
      {/* Gradual Deep Burgundy Atmospheric Lighting */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 0 ? 1 : 0 }}
        transition={{ duration: 2.8, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(59,24,39,0.72) 0%, rgba(28,12,20,0.48) 38%, rgba(8,9,11,0.98) 76%)',
        }}
      />

      {/* Soft Upper Halo */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.16, 0.3, 0.16],
          scale: [0.95, 1.05, 0.95],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: 'rgba(197, 139, 154, 0.24)' }}
      />

      {/* Floating Rose Petals & Golden Dust */}
      <ParticleBackground mode="opening" className="opacity-90" />

      {/* Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 35%, rgba(8,9,11,0.78) 100%)',
        }}
      />

      {/* Main Centered Story Container */}
      <div className="relative z-10 flex min-h-[280px] max-w-3xl flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {phase < 4 && (
            <motion.p
              key={`statement-${phase}`}
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-2xl leading-relaxed font-normal tracking-wide text-[#F4F1ED]/92 sm:text-4xl md:text-[2.6rem]"
            >
              {STATEMENTS[phase]}
            </motion.p>
          )}

          {phase === 4 && (
            <motion.div
              key="birth-date"
              initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center gap-4"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-16 -inset-y-10 -z-10 rounded-full bg-[#D6B77A]/12 blur-3xl"
              />
              <span className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
              <p className="font-serif text-4xl font-light tracking-[0.28em] text-gold-shimmer sm:text-6xl">
                27 · 12 · 2004
              </p>
              <span className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
            </motion.div>
          )}

          {phase >= 5 && (
            <motion.div
              key="opening-final"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-6"
            >
              <p className="font-mono text-xs tracking-[0.38em] text-[#C58B9A] uppercase sm:text-sm">
                27 · 12 · 2004 — 27 · 12 · 2026
              </p>

              <h1 className="font-serif text-3xl font-medium tracking-[0.1em] text-gold-shimmer sm:text-5xl md:text-6xl">
                22 YEARS OF BEING YOU.
              </h1>

              <p className="max-w-lg font-editorial text-lg italic tracking-wide text-[#F4F1ED]/70 sm:text-xl">
                &ldquo;Every great story begins with a beautiful beginning.&rdquo;
              </p>

              <motion.button
                type="button"
                onClick={handleEnter}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="glass-button group relative mt-4 inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full px-8 py-4 font-tech text-xs font-medium tracking-[0.26em] text-[#F4F1ED] uppercase sm:px-10 sm:text-[13px]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#D6B77A]/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <Sparkles className="h-3.5 w-3.5 text-[#D6B77A]" />
                <span>Enter the Experience</span>
              </motion.button>

              <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-[#F4F1ED]/38 uppercase">
                Soundtrack begins gently on entry · Best with headphones
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Delicate Chapter Progress Dots & Skip */}
      <div className="absolute bottom-8 left-0 right-0 z-10 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((dot) => (
            <span
              key={dot}
              className={`h-1 rounded-full transition-all duration-500 ${
                dot === phase
                  ? 'w-7 bg-[#D6B77A]'
                  : dot < phase
                    ? 'w-2 bg-[#D6B77A]/45'
                    : 'w-2 bg-white/15'
              }`}
            />
          ))}
        </div>

        {phase < 5 && (
          <button
            type="button"
            onClick={skipToFinal}
            className="cursor-pointer font-mono text-[10px] tracking-[0.24em] text-[#F4F1ED]/40 uppercase transition hover:text-[#D6B77A]"
          >
            Skip Intro
          </button>
        )}
      </div>
    </motion.div>
  );
};
