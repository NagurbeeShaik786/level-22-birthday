import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Aperture, Camera, X } from 'lucide-react';
import { audioEngine } from '../utils/ambientAudio';

interface PhotoCategory {
  id: string;
  num: string;
  title: string;
  caption: string;
  meta: string;
  image: string;
  aspect: string;
}

const CATEGORIES: PhotoCategory[] = [
  {
    id: 'portraits',
    num: '01',
    title: 'PORTRAITS',
    caption: 'Capturing the beauty of a moment.',
    meta: '50MM · F/1.4 · CHIAROSCURO',
    image: '/images/photo-portrait.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'street',
    num: '02',
    title: 'STREET PHOTOGRAPHY',
    caption: 'Finding extraordinary stories in ordinary places.',
    meta: '35MM · F/2.0 · DUSK FILM',
    image: '/images/photo-street.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'nature',
    num: '03',
    title: 'NATURE & LANDSCAPES',
    caption: 'Some of the best views remind us how beautiful life can be.',
    meta: '24MM · F/8.0 · BLUE HOUR',
    image: '/images/photo-nature.svg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'creative',
    num: '04',
    title: 'CREATIVE PHOTOGRAPHY',
    caption: 'Seeing the world differently.',
    meta: '85MM · F/1.8 · REFRACTION',
    image: '/images/photo-creative.svg',
    aspect: 'aspect-[3/4]',
  },
];

export const PhotographyGallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [lightbox, setLightbox] = useState<PhotoCategory | null>(null);
  const [shutterActive, setShutterActive] = useState(false);
  const [capturedMsg, setCapturedMsg] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const triggerCapture = () => {
    audioEngine.playShutter();
    setShutterActive(true);
    setCapturedMsg(false);
    window.setTimeout(() => {
      setShutterActive(false);
      setCapturedMsg(true);
    }, 520);
  };

  const visibleItems =
    filter === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.id === filter);

  return (
    <section
      id="lens"
      className="relative overflow-hidden bg-transparent px-6 py-28 sm:px-10 sm:py-36"
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Subtle Darkroom Amber Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#3B1827]/28 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6B77A]/28 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
            <Aperture className="h-3.5 w-3.5 text-[#D6B77A]" />
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#D6B77A] uppercase">
              Chapter V · Darkroom Portfolio
            </span>
          </div>

          <h2 className="font-serif text-3xl font-medium tracking-[0.04em] text-[#F4F1ED] sm:text-5xl md:text-6xl">
            LIFE THROUGH HIS LENS.
          </h2>
          <p className="mt-5 max-w-xl font-editorial text-xl italic text-[#F4F1ED]/70 sm:text-2xl">
            Every frame tells a story. Every moment deserves to be remembered.
          </p>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {[{ id: 'all', label: 'All Frames' }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.title }))].map(
              (tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playGlassTap();
                    setFilter(tab.id);
                  }}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
                    filter === tab.id
                      ? 'border-[#D6B77A]/60 bg-[#D6B77A]/14 text-[#D6B77A]'
                      : 'border-white/12 bg-white/[0.03] text-[#F4F1ED]/60 hover:border-white/25 hover:text-[#F4F1ED]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            )}
          </div>
        </motion.div>

        {/* Polaroid / Editorial Darkroom Grid */}
        <motion.div
          layout
          className={`mt-14 grid gap-7 ${
            visibleItems.length === 1
              ? 'mx-auto max-w-md grid-cols-1'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                onClick={() => {
                  audioEngine.playGlassTap();
                  setLightbox(item);
                }}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8, rotate: idx % 2 === 0 ? -0.6 : 0.6 }}
                className="glass-neutral group cursor-pointer rounded-2xl p-3.5 pb-6 text-left transition-all duration-500 hover:border-[#D6B77A]/42 hover:shadow-[0_26px_68px_rgba(0,0,0,0.58)]"
              >
                <div className={`relative w-full overflow-hidden rounded-xl bg-[#08090B] ${item.aspect}`}>
                  <img
                    src={item.image}
                    alt={`${item.title} — editorial photography`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
                  />
                  {/* Subtle Darkroom Corner Viewfinder */}
                  <div className="pointer-events-none absolute inset-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <span className="absolute left-0 top-0 h-3.5 w-3.5 border-l border-t border-[#D6B77A]" />
                    <span className="absolute right-0 top-0 h-3.5 w-3.5 border-r border-t border-[#D6B77A]" />
                    <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-[#D6B77A]" />
                    <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-[#D6B77A]" />
                  </div>
                </div>

                <div className="mt-4 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#D6B77A]">
                      {item.num}
                    </span>
                    <span className="font-mono text-[8px] tracking-[0.16em] text-[#F4F1ED]/38">
                      {item.meta}
                    </span>
                  </div>
                  <h3 className="mt-2 font-tech text-xs font-semibold tracking-[0.18em] text-[#F4F1ED] uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-editorial text-lg italic leading-snug text-[#F4F1ED]/68">
                    &ldquo;{item.caption}&rdquo;
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Camera Shutter Action */}
        <div className="mt-16 flex flex-col items-center gap-5 text-center">
          <button
            type="button"
            onClick={triggerCapture}
            className="glass-button group inline-flex cursor-pointer items-center gap-3 rounded-full px-8 py-4 font-tech text-xs font-medium tracking-[0.24em] text-[#F4F1ED] uppercase"
          >
            <Camera className="h-4 w-4 text-[#D6B77A] transition-transform duration-300 group-hover:scale-110" />
            <span>Capture the Moment</span>
          </button>

          <AnimatePresence mode="wait">
            {capturedMsg && (
              <motion.p
                key="captured-quote"
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="font-serif text-xl italic text-[#D6B77A] sm:text-2xl"
              >
                &ldquo;Some moments deserve to last forever.&rdquo;
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Realistic Full-Viewport Camera Shutter Curtain + Flash */}
      <AnimatePresence>
        {shutterActive && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[60] flex flex-col"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.18, ease: 'easeInOut' }}
              className="h-1/2 w-full origin-top bg-[#08090B]"
            />
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.18, ease: 'easeInOut' }}
              className="h-1/2 w-full origin-bottom bg-[#08090B]"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.85, 0] }}
              transition={{ duration: 0.42 }}
              className="fixed inset-0 bg-[#F4F1ED]"
            />
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-lg sm:p-8"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.title}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#111318] md:flex-row"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photograph lightbox"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#F4F1ED] backdrop-blur-md hover:border-[#D6B77A]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#08090B] md:w-1/2">
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-8 md:w-1/2">
                <span className="font-mono text-[10px] tracking-[0.28em] text-[#D6B77A]">
                  {lightbox.num} · {lightbox.meta}
                </span>
                <h3 className="mt-3 font-serif text-3xl text-[#F4F1ED]">
                  {lightbox.title}
                </h3>
                <p className="mt-4 font-editorial text-2xl italic leading-relaxed text-[#F4F1ED]/80">
                  &ldquo;{lightbox.caption}&rdquo;
                </p>
                <p className="mt-6 text-xs leading-relaxed text-[#F4F1ED]/48">
                  Swap these frames anytime with his own photographs in{' '}
                  <code className="text-[#D6B77A]/80">public/images/</code>.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
