import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';
import { usePhotos } from '../context/PhotoContext';

const LETTER_PARAGRAPHS: string[] = [
  'Twenty-two years ago, the world became a little brighter with your arrival.',
  'And today, we celebrate not just another year, but the wonderful person you continue to become.',
  'You have dreams worth chasing, passions worth exploring and a future full of possibilities.',
  'Never stop being curious.\nNever stop learning.\nNever stop creating.\nNever stop capturing beautiful moments.\nNever stop believing in yourself.',
  'May you find happiness in the little things, strength in difficult moments, courage to follow your dreams and success in everything you work towards.',
  'May your life be filled with adventures as exciting as your favourite games, achievements as remarkable as the technology you admire, journeys as beautiful as the photographs you capture and memories more precious than anything money can buy.',
  'Keep your heart kind, your mind curious and your dreams limitless.',
  'No matter how far life takes you, always remember that you have people who believe in you, support you and genuinely wish to see you happy.',
  'I hope the coming years bring you more laughter, more unforgettable experiences, more opportunities and countless reasons to smile.',
  'You deserve every beautiful thing life has to offer.',
];

export const BirthdayMessage: React.FC = () => {
  const { heroPhoto } = usePhotos();

  return (
    <section
      id="letter"
      className="relative overflow-hidden px-6 py-28 sm:px-10 sm:py-40"
      style={{
        background:
          'linear-gradient(180deg, rgba(16,8,12,0.12) 0%, rgba(59,24,39,0.22) 50%, rgba(16,8,12,0.14) 100%)',
      }}
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Soft Warm Heart-Glow Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
        style={{ background: 'rgba(214, 183, 122, 0.12)' }}
      />

      {/* Calm Floating Golden Particles */}
      <ParticleBackground mode="heart" className="opacity-60" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C58B9A]/35 bg-[#C58B9A]/10 px-4 py-1.5 backdrop-blur-md">
            <Heart className="h-3.5 w-3.5 fill-[#C58B9A]/60 text-[#C58B9A]" />
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#E6BAC6] uppercase">
              A Message From The Heart
            </span>
          </div>

          <h2 className="font-serif text-3xl font-medium leading-tight tracking-[0.04em] text-[#F4F1ED] sm:text-5xl">
            MORE THAN JUST ANOTHER BIRTHDAY.
          </h2>

          {/* Optional Portrait Cameo */}
          {heroPhoto && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.0, delay: 0.15 }}
              className="mx-auto mt-10 h-32 w-32 overflow-hidden rounded-full border-2 border-[#D6B77A]/55 p-1 shadow-[0_0_50px_rgba(214,183,122,0.22)] sm:h-36 sm:w-36"
            >
              <img
                src={heroPhoto}
                alt="Portrait of the birthday brother"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </motion.div>
          )}
        </motion.div>

        {/* Quiet Glass Sanctuary Letter */}
        <div className="glass-burgundy relative mt-12 overflow-hidden rounded-[2.2rem] px-7 py-12 sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#D6B77A]/45 to-transparent"
          />
          <div className="space-y-7 text-center sm:text-left">
            {LETTER_PARAGRAPHS.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.9,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="whitespace-pre-line font-editorial text-xl font-normal leading-[1.78] tracking-[0.01em] text-[#F4F1ED]/90 sm:text-[1.45rem]"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="pt-8 text-center"
            >
              <div className="mx-auto mb-8 h-px w-24 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />

              <p className="font-serif text-2xl font-medium tracking-[0.06em] text-gold-shimmer sm:text-3xl">
                HAPPY 22ND BIRTHDAY, BROTHER!
              </p>

              <p className="mt-4 font-editorial text-xl italic text-[#F4F1ED]/80 sm:text-2xl">
                With lots of love, always.
              </p>

              <p className="mt-8 font-mono text-[11px] tracking-[0.34em] text-[#C58B9A] uppercase">
                ALWAYS ROOTING FOR YOU.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
