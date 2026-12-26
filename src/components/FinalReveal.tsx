import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';
import { usePhotos } from '../context/PhotoContext';

interface FinalRevealProps {
  onReplay: () => void;
}

const PRELUDE_LINES = [
  'EVERY JOURNEY HAS A NEXT LEVEL...',
  'EVERY DREAM DESERVES A CHANCE...',
  'AND EVERY LEGEND HAS A STORY.',
];

export const FinalReveal: React.FC<FinalRevealProps> = ({ onReplay }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });
  const { heroPhoto } = usePhotos();
  // step 0..2 prelude lines, step 3 grand finale
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (step >= 3) return;
    const timer = window.setTimeout(() => {
      setStep((prev) => prev + 1);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [inView, step]);

  return (
    <section
      id="finale"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-transparent px-6 py-28 text-center sm:px-10"
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Dramatic Spotlight Aura (Intensifies on Reveal) */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: step >= 3 ? 1 : 0.2,
          scale: step >= 3 ? 1.05 : 0.8,
        }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
        style={{
          background:
            'radial-gradient(circle, rgba(214,183,122,0.22) 0%, rgba(197,139,154,0.16) 40%, rgba(59,24,39,0.22) 66%, transparent 82%)',
        }}
      />

      {/* Golden Dust + Rose Petals */}
      {step >= 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8 }}
          className="pointer-events-none absolute inset-0"
        >
          <ParticleBackground mode="final" className="opacity-95" />
        </motion.div>
      )}

      <div className="relative z-10 flex min-h-[420px] max-w-3xl flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {step < 3 ? (
            <motion.p
              key={`finale-line-${step}`}
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -14, filter: 'blur(5px)' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-2xl font-normal tracking-[0.14em] text-[#F4F1ED]/90 sm:text-4xl"
            >
              {PRELUDE_LINES[step]}
            </motion.p>
          ) : (
            <motion.div
              key="finale-grand"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              {/* Centered Portrait Spotlight */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative mb-9"
              >
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#D6B77A]/38 via-[#C58B9A]/26 to-transparent blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute -inset-2.5 rounded-full border border-[#D6B77A]/28"
                />
                <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-[#D6B77A]/65 bg-[#111318] p-1.5 shadow-[0_0_90px_rgba(214,183,122,0.3)] sm:h-52 sm:w-52">
                  {heroPhoto ? (
                    <img
                      src={heroPhoto}
                      alt="Birthday celebrant spotlight"
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-[#2B1520] to-[#0E0D11]">
                      <span className="font-serif text-6xl font-light text-gold-shimmer">
                        22
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>

              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.34em] text-[#D6B77A] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>27 DECEMBER 2026</span>
                <Sparkles className="h-3.5 w-3.5" />
              </p>

              <h2 className="mt-5 font-serif text-4xl font-medium tracking-[0.06em] text-gold-shimmer sm:text-6xl">
                LEVEL 22 UNLOCKED.
              </h2>

              <p className="mt-4 font-tech text-xl font-medium tracking-[0.22em] text-[#F4F1ED] uppercase sm:text-2xl">
                HAPPY 22ND BIRTHDAY!
              </p>

              <p className="mt-5 font-editorial text-2xl italic tracking-wide text-[#C58B9A] sm:text-3xl">
                THE BEST IS YET TO COME.
              </p>

              <div className="my-8 h-px w-28 bg-gradient-to-r from-transparent via-[#D6B77A]/80 to-transparent" />

              <p className="font-mono text-xs tracking-[0.32em] text-[#F4F1ED]/70 uppercase">
                THE WORLD IS YOURS TO EXPLORE.
              </p>

              <motion.button
                type="button"
                onClick={onReplay}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="glass-button mt-12 inline-flex cursor-pointer items-center gap-3 rounded-full px-8 py-4 font-tech text-xs font-medium tracking-[0.24em] text-[#F4F1ED] uppercase"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#D6B77A]" />
                <span>Relive the Experience</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet Jump-Ahead Trigger while prelude plays */}
        {inView && step < 3 && (
          <button
            type="button"
            onClick={() => setStep(3)}
            className="mt-10 cursor-pointer font-mono text-[10px] tracking-[0.24em] text-[#F4F1ED]/35 uppercase transition hover:text-[#D6B77A]"
          >
            Reveal Finale
          </button>
        )}
      </div>

      {/* Minimal Footer */}
      <footer className="absolute bottom-6 left-0 right-0 z-10 px-6 text-center">
        <p className="font-mono text-[9px] tracking-[0.24em] text-[#F4F1ED]/30 uppercase">
          Crafted with love for Level 22 · 27 · 12 · 2004 — 27 · 12 · 2026
        </p>
      </footer>
    </section>
  );
};
