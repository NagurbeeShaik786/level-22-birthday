import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Gamepad2, X } from 'lucide-react';
import { audioEngine } from '../utils/ambientAudio';

interface GameWorld {
  id: string;
  title: string;
  tag: string;
  theme: string;
  message: string;
  description: string;
  image: string;
  accent: string;
  glow: string;
}

const WORLDS: GameWorld[] = [
  {
    id: 'gta',
    title: 'GTA',
    tag: 'World 01 · Open Horizon',
    theme: 'Neon City · Midnight Boulevards',
    message: 'Life is an open world. Make your own story.',
    description:
      'Rain-slicked avenues, electric horizons, and the freedom to choose every road ahead — a world built for those who refuse to follow a fixed script.',
    image: '/images/world-gta.jpg',
    accent: '#60A5FA',
    glow: 'rgba(59, 130, 246, 0.28)',
  },
  {
    id: 'gow',
    title: 'GOD OF WAR',
    tag: 'World 02 · Mythology',
    theme: 'Ancient Monoliths · Dramatic Skies',
    message: 'Strength is not just about power. It is about never giving up.',
    description:
      'Forged through towering storms and quiet resolve — a reminder that true greatness comes from endurance, discipline, and standing tall through every chapter.',
    image: '/images/world-gow.jpg',
    accent: '#A78BFA',
    glow: 'rgba(139, 92, 246, 0.28)',
  },
  {
    id: 'spiderman',
    title: 'SPIDER-MAN',
    tag: 'World 03 · Skyline',
    theme: 'Golden-Hour Metropolis · Above the Noise',
    message: 'Even the smallest actions can make a big difference.',
    description:
      'High above the glowing avenues at sunset, every leap takes heart — celebrating kindness, courage, and showing up for the people who matter.',
    image: '/images/world-spiderman.jpg',
    accent: '#F87171',
    glow: 'rgba(239, 68, 68, 0.24)',
  },
  {
    id: 'marvel',
    title: 'MARVEL',
    tag: 'World 04 · Cosmic',
    theme: 'Infinite Universe · Cinematic Scale',
    message: 'Every legend starts with a dream.',
    description:
      'Across galaxies of possibility, imagination becomes legacy — because the boldest journeys always begin long before the world sees what you are building.',
    image: '/images/world-marvel.jpg',
    accent: '#D6B77A',
    glow: 'rgba(214, 183, 122, 0.26)',
  },
];

export const GamingUniverse: React.FC = () => {
  const [selected, setSelected] = useState<GameWorld | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openWorld = (world: GameWorld) => {
    audioEngine.playGlassTap();
    setSelected(world);
  };

  return (
    <section
      id="gaming"
      className="relative overflow-hidden bg-transparent px-6 py-28 sm:px-10 sm:py-36"
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Subtle PlayStation 5–inspired Blue & Violet Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-[560px] w-[560px] rounded-full bg-[#1D4ED8]/[0.14] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-24 h-[560px] w-[560px] rounded-full bg-[#6D28D9]/[0.13] blur-[150px]"
      />
      {/* Subtle Geometric Console Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#60A5FA]/28 bg-[#1E3A8A]/18 px-4 py-1.5 backdrop-blur-md">
            <Gamepad2 className="h-3.5 w-3.5 text-[#93C5FD]" />
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#BFDBFE] uppercase">
              Chapter II · The Gaming Universe
            </span>
          </div>

          <h2 className="max-w-4xl font-tech text-3xl font-semibold leading-[1.12] tracking-[0.02em] text-[#F4F1ED] sm:text-5xl">
            REAL LIFE IS AN ADVENTURE.
            <span className="mt-2 block bg-gradient-to-r from-[#93C5FD] via-[#C4B5FD] to-[#F4F1ED] bg-clip-text text-transparent">
              GAMING IS ANOTHER UNIVERSE.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F4F1ED]/62 sm:text-base">
            Four worlds inspired by PlayStation 5 culture — reimagined as original cinematic realms. Select any world to step closer.
          </p>
        </motion.div>

        {/* Four Interactive World Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {WORLDS.map((world, idx) => (
            <motion.button
              key={world.id}
              type="button"
              onClick={() => openWorld(world)}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative flex aspect-[16/10] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-white/14 bg-[#111318] p-7 text-left shadow-[0_22px_68px_rgba(0,0,0,0.56)] ring-1 ring-inset ring-white/10 transition-all duration-500 hover:border-white/32 hover:shadow-[0_28px_80px_rgba(0,0,0,0.68)] sm:p-9"
            >
              {/* Original Artwork Background with Slow Parallax Zoom */}
              <img
                src={world.image}
                alt={`${world.title} inspired original cinematic environment`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
              />

              {/* Hover Aura Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 80% 20%, ${world.glow}, transparent 60%)`,
                }}
              />

              {/* Dark Cinematic Readability Gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/48 to-[#08090B]/15"
              />

              {/* Corner Expand Icon */}
              <span className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-black/35 text-[#F4F1ED]/80 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#D6B77A]/60 group-hover:text-[#F4F1ED]">
                <ArrowUpRight className="h-4 w-4" />
              </span>

              {/* Card Text */}
              <div className="relative z-10 max-w-md">
                <p
                  className="font-mono text-[10px] tracking-[0.26em] uppercase"
                  style={{ color: world.accent }}
                >
                  {world.tag}
                </p>
                <h3 className="mt-2 font-tech text-2xl font-semibold tracking-[0.06em] text-[#F4F1ED] sm:text-3xl">
                  {world.title}
                </h3>
                <p className="mt-2.5 font-editorial text-xl italic leading-snug text-[#F4F1ED]/86">
                  &ldquo;{world.message}&rdquo;
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Fine Print Attribution Note */}
        <p className="mt-10 text-center font-mono text-[10px] tracking-[0.16em] text-[#F4F1ED]/32">
          Original inspired environments created for personal celebration. No official affiliation or copyrighted media.
        </p>
      </div>

      {/* Expanded World Glass Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-lg sm:p-8"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-dark relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/18"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close world preview"
                className="absolute right-5 top-5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-[#F4F1ED] backdrop-blur-md transition hover:border-[#D6B77A]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent" />
              </div>

              <div className="p-7 sm:p-10">
                <p
                  className="font-mono text-[10px] tracking-[0.28em] uppercase"
                  style={{ color: selected.accent }}
                >
                  {selected.tag} · {selected.theme}
                </p>
                <h3 className="mt-2 font-tech text-3xl font-semibold tracking-[0.06em] text-[#F4F1ED] sm:text-4xl">
                  {selected.title}
                </h3>
                <p className="mt-4 font-serif text-xl italic text-[#D6B77A] sm:text-2xl">
                  &ldquo;{selected.message}&rdquo;
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F4F1ED]/70 sm:text-base">
                  {selected.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
