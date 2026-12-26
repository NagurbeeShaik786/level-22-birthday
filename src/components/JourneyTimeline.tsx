import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ImagePlus } from 'lucide-react';
import { usePhotos } from '../context/PhotoContext';

interface Milestone {
  year: string;
  title: string;
  subtitle: string;
  accent: string;
}

const MILESTONES: Milestone[] = [
  {
    year: '2004',
    title: 'THE BEGINNING',
    subtitle: '27 December 2004 — A new story entered the world.',
    accent: '#C58B9A',
  },
  {
    year: '2010',
    title: 'CHILDHOOD ADVENTURES',
    subtitle: 'Days built on curiosity, wonder, and endless imagination.',
    accent: '#D6B77A',
  },
  {
    year: '2015',
    title: 'DISCOVERING THE WORLD',
    subtitle: 'Asking bigger questions and finding what sparks the soul.',
    accent: '#C58B9A',
  },
  {
    year: '2020',
    title: 'NEW DREAMS',
    subtitle: 'Passions taking sharper form and horizons growing wider.',
    accent: '#D6B77A',
  },
  {
    year: '2024',
    title: 'NEW CHAPTERS',
    subtitle: 'Stepping forward with courage, individuality, and purpose.',
    accent: '#C58B9A',
  },
  {
    year: '2026',
    title: 'LEVEL 22',
    subtitle: '27 December 2026 — The best chapters are still unwritten.',
    accent: '#D6B77A',
  },
];

export const JourneyTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { milestonePhotos, setMilestonePhoto } = usePhotos();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleMilestoneUpload = (
    year: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMilestonePhoto(year, URL.createObjectURL(file));
  };

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-transparent px-6 py-28 sm:px-10 sm:py-36"
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Subtle Radial Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B1827]/22 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 text-center"
        >
          <p className="mb-4 font-mono text-[10px] tracking-[0.34em] text-[#C58B9A] uppercase">
            Chapter I · The Timeline
          </p>
          <h2 className="font-serif text-3xl font-medium tracking-[0.04em] text-[#F4F1ED] sm:text-5xl">
            22 YEARS. ONE INCREDIBLE JOURNEY.
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-editorial text-xl italic text-[#F4F1ED]/65">
            &ldquo;Life is not about reaching the highest level. It is about enjoying every moment of the journey.&rdquo;
          </p>
        </motion.div>

        {/* Vertical Cinematic Timeline */}
        <div ref={containerRef} className="relative">
          {/* Base Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-px"
          />
          {/* Animated Scroll-Linked Gold Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute bottom-0 left-5 top-0 w-[1.5px] origin-top bg-gradient-to-b from-[#C58B9A] via-[#D6B77A] to-[#D6B77A] shadow-[0_0_16px_rgba(214,183,122,0.55)] md:left-1/2 md:-translate-x-[0.75px]"
          />

          <div className="space-y-12 md:space-y-16">
            {MILESTONES.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              const photo = milestonePhotos[milestone.year];
              const inputId = `milestone-photo-${milestone.year}`;

              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative grid grid-cols-1 items-center md:grid-cols-2 ${
                    isLeft ? '' : ''
                  }`}
                >
                  {/* Node Dot */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-8 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-[#D6B77A]/60 bg-[#08090B] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: milestone.accent,
                        boxShadow: `0 0 12px ${milestone.accent}`,
                      }}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-12 md:text-right'
                        : 'md:col-start-2 md:pl-12 md:text-left'
                    }`}
                  >
                    <article
                      className={`glass-burgundy group relative overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:border-[#D6B77A]/48 hover:shadow-[0_24px_64px_rgba(0,0,0,0.5)] sm:p-7 ${
                        milestone.year === '2026'
                          ? 'border-[#D6B77A]/45 shadow-[0_20px_60px_rgba(214,183,122,0.12)]'
                          : ''
                      }`}
                    >
                      <div
                        className={`flex items-baseline justify-between gap-4 ${
                          isLeft ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <span
                          className="font-serif text-3xl font-medium tracking-[0.06em] sm:text-4xl"
                          style={{ color: milestone.accent }}
                        >
                          {milestone.year}
                        </span>
                        <label
                          htmlFor={inputId}
                          title="Add an optional photograph for this milestone"
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[9px] tracking-[0.18em] text-[#F4F1ED]/55 uppercase transition hover:border-[#D6B77A]/50 hover:text-[#D6B77A]"
                        >
                          <ImagePlus className="h-3 w-3" />
                          <span>{photo ? 'Change' : 'Photo Slot'}</span>
                        </label>
                        <input
                          id={inputId}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleMilestoneUpload(milestone.year, e)}
                        />
                      </div>

                      <h3 className="mt-3 font-tech text-sm font-semibold tracking-[0.22em] text-[#F4F1ED] uppercase sm:text-base">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4F1ED]/62">
                        {milestone.subtitle}
                      </p>

                      {photo && (
                        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
                          <img
                            src={photo}
                            alt={`${milestone.year} — ${milestone.title}`}
                            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      )}
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
