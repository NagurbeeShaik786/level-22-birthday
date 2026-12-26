import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ImagePlus, Sparkles } from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';
import { usePhotos } from '../context/PhotoContext';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { heroPhoto, setCustomHeroPhoto } = usePhotos();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.12]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomHeroPhoto(objectUrl);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-transparent px-6 pb-20 pt-28 sm:px-10"
    >
      {/* Subtle Background Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 36%, rgba(59,24,39,0.28) 0%, rgba(17,19,24,0.14) 48%, transparent 82%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6B77A]/[0.06] blur-[130px]"
      />

      {/* Ambient Backdrop Blur Echo when Photo Is Present */}
      {heroPhoto && (
        <motion.div
          style={{ scale: bgScale }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.18]"
        >
          <img
            src={heroPhoto}
            alt=""
            className="h-full w-full scale-110 object-cover object-top blur-[60px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/60 to-[#08090B]/80" />
        </motion.div>
      )}

      <ParticleBackground mode="hero" className="opacity-70" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
      >
        {/* Left Editorial Typography Column */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D6B77A]/30 bg-[#D6B77A]/8 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3 w-3 text-[#D6B77A]" />
            <span className="font-mono text-[10px] tracking-[0.26em] text-[#D6B77A] uppercase">
              The Art of Being You
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl font-medium leading-[1.04] tracking-[0.04em] text-[#F4F1ED] sm:text-6xl xl:text-7xl"
          >
            <span className="block">LEVEL 22</span>
            <span className="mt-1 block text-gold-shimmer">UNLOCKED</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl font-editorial text-2xl font-light italic tracking-wide text-[#F4F1ED]/80 sm:text-3xl"
          >
            A new chapter. A thousand possibilities.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-md text-xs tracking-[0.22em] text-[#C58B9A]/85 uppercase"
          >
            22 Years. Countless Dreams. An Infinite Future.
          </motion.p>

          {/* Required Information Glass Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.56, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="glass-burgundy mt-10 grid w-full max-w-lg grid-cols-2 overflow-hidden rounded-2xl"
          >
            {[
              { label: 'Edition', value: 'BIRTHDAY EDITION' },
              { label: 'Date', value: '27 DECEMBER 2026' },
              { label: 'Milestone', value: 'LEVEL 22' },
              { label: 'Status', value: 'UNSTOPPABLE' },
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`flex flex-col gap-1 px-5 py-4 text-left transition-colors duration-300 hover:bg-white/[0.04] ${
                  idx < 2 ? 'border-b border-white/10' : ''
                } ${idx % 2 === 0 ? 'border-r border-white/10' : ''}`}
              >
                <span className="font-mono text-[9px] tracking-[0.26em] text-[#F4F1ED]/52 uppercase">
                  {item.label}
                </span>
                <span
                  className={`font-tech text-xs font-medium tracking-[0.14em] uppercase sm:text-[13px] ${
                    item.value === 'UNSTOPPABLE'
                      ? 'text-[#E8C988]'
                      : 'text-[#F4F1ED]'
                  }`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Cinematic Portrait Reveal Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6"
        >
          <div className="group relative w-full max-w-[420px]">
            {/* Outer Champagne Glow Ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-[#D6B77A]/22 via-[#3B1827]/24 to-transparent opacity-80 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
            />

            {/* Main Framed Portrait — Architectural Frosted Bezel */}
            <div className="glass-burgundy relative rounded-[2.25rem] p-2.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-[#D6B77A]/28 bg-[#111318] shadow-[0_24px_80px_rgba(0,0,0,0.62)]">
              {heroPhoto ? (
                <motion.img
                  src={heroPhoto}
                  alt="Portrait of the birthday celebrant"
                  animate={{ scale: [1, 1.045, 1] }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full object-cover object-top"
                  style={{ filter: 'contrast(1.03) saturate(1.02)' }}
                />
              ) : (
                /* Dignified editorial monogram placeholder — never invents a face */
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#171219] via-[#111318] to-[#08090B] px-8 text-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 34%, rgba(214,183,122,0.14) 0%, rgba(59,24,39,0.22) 45%, transparent 72%)',
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="font-mono text-[10px] tracking-[0.34em] text-[#D6B77A]/75 uppercase">
                      Portrait Frame
                    </span>
                    <div className="my-6 flex h-32 w-32 items-center justify-center rounded-full border border-[#D6B77A]/35 bg-white/[0.03] shadow-[inset_0_0_40px_rgba(214,183,122,0.08)]">
                      <span className="font-serif text-6xl font-light text-gold-shimmer">
                        22
                      </span>
                    </div>
                    <p className="max-w-[230px] font-editorial text-lg italic leading-relaxed text-[#F4F1ED]/70">
                      Reserved for his original portrait, untouched and unforgettable.
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="glass-button mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 font-tech text-[10px] tracking-[0.22em] text-[#F4F1ED] uppercase"
                    >
                      <ImagePlus className="h-3.5 w-3.5 text-[#D6B77A]" />
                      Add His Photo
                    </button>
                    <p className="mt-3 font-mono text-[9px] tracking-[0.16em] text-[#F4F1ED]/38">
                      Or drop <code className="text-[#D6B77A]/75">public/photos/brother-hero.jpg</code>
                    </p>
                  </div>
                </div>
              )}

              {/* Soft Cinematic Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,9,11,0.12) 0%, transparent 35%, rgba(8,9,11,0.58) 100%)',
                }}
              />

              {/* Subtle Replace Photo Pill when Photo Is Loaded */}
              {heroPhoto && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Preview a different portrait photo"
                  className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#08090B]/55 text-[#F4F1ED]/75 opacity-0 backdrop-blur-md transition-all duration-300 hover:border-[#D6B77A]/70 hover:text-[#D6B77A] group-hover:opacity-100"
                >
                  <ImagePlus className="h-4 w-4" />
                </button>
              )}

              {/* Editorial Frame Caption */}
              <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.28em] text-[#D6B77A] uppercase">
                    Since 2004
                  </p>
                  <p className="font-serif text-lg tracking-wide text-[#F4F1ED]">
                    The Birthday Edition
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#F4F1ED]/65">
                  27 · 12
                </span>
              </div>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
              aria-label="Upload brother's portrait photo for preview"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#journey"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.9 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#F4F1ED]/55 transition-colors hover:text-[#D6B77A]"
      >
        <span className="font-mono text-[9px] tracking-[0.34em] uppercase">Scroll</span>
        <span className="relative h-7 w-px overflow-hidden bg-white/15">
          <motion.span
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#D6B77A] to-transparent"
          />
        </span>
        <ChevronDown className="-mt-1.5 h-3.5 w-3.5 opacity-75" />
      </motion.a>
    </section>
  );
};
