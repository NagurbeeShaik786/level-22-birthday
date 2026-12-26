import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Flame, Gauge, SunMedium } from 'lucide-react';
import { audioEngine } from '../utils/ambientAudio';

interface VehicleFeature {
  id: string;
  tag: string;
  name: string;
  caption: string;
  narrative: string;
  environment: string;
  image: string;
  moodPillars: { label: string; value: string }[];
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const VEHICLES: VehicleFeature[] = [
  {
    id: 'thar',
    tag: 'Vehicle 01 · Off-Road Icon',
    name: 'MAHINDRA THAR',
    caption: 'Built for adventure. Made for freedom.',
    narrative:
      'When the paved roads end and the mountains begin, true freedom takes over. Rugged presence, quiet confidence, and an open invitation to chase horizons off the map.',
    environment: 'Dark Off-Road Ridge · Blue-Hour Mist',
    image: '/images/garage-thar.jpg',
    moodPillars: [
      { label: 'Terrain', value: 'Go Anywhere' },
      { label: 'Spirit', value: 'Untamed' },
      { label: 'Horizon', value: 'Wide Open' },
    ],
    icon: Compass,
    accent: '#D6B77A',
  },
  {
    id: 'lamborghini',
    tag: 'Vehicle 02 · Luxury Hypercar',
    name: 'LAMBORGHINI',
    caption: 'Not just a car. A dream on wheels.',
    narrative:
      'Razor-sharp geometry bathed in warm showroom reflections — a timeless symbol of audacity, craftsmanship, and refusing to settle for anything ordinary.',
    environment: 'Private Brutalist Garage · Warm Strip Light',
    image: '/images/garage-lambo.jpg',
    moodPillars: [
      { label: 'Design', value: 'Sculptural' },
      { label: 'Presence', value: 'Unmistakable' },
      { label: 'Philosophy', value: 'Limitless' },
    ],
    icon: Flame,
    accent: '#C58B9A',
  },
];

export const DreamGarage: React.FC = () => {
  const [activeVehicle, setActiveVehicle] = useState<string>('thar');
  const [studioLight, setStudioLight] = useState<boolean>(true);

  const handleToggleLight = () => {
    audioEngine.playGlassTap();
    setStudioLight((prev) => !prev);
  };

  return (
    <section
      id="garage"
      className="relative overflow-hidden bg-transparent px-6 py-28 sm:px-10 sm:py-36"
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Subtle Garage Overhead Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full blur-[160px] transition-opacity duration-700 ${
          studioLight ? 'opacity-100' : 'opacity-20'
        }`}
        style={{
          background:
            'radial-gradient(ellipse, rgba(214,183,122,0.18) 0%, rgba(59,24,39,0.12) 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D6B77A]/28 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
              <Gauge className="h-3.5 w-3.5 text-[#D6B77A]" />
              <span className="font-mono text-[10px] tracking-[0.28em] text-[#D6B77A] uppercase">
                Chapter VI · Dream Garage
              </span>
            </div>
            <h2 className="font-tech text-3xl font-semibold tracking-[0.03em] text-[#F4F1ED] sm:text-5xl">
              DREAMS DON&apos;T HAVE{' '}
              <span className="text-gold-shimmer">SPEED LIMITS.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleLight}
            className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-5 py-2.5 font-mono text-[10px] tracking-[0.22em] uppercase backdrop-blur-md transition-all duration-300 ${
              studioLight
                ? 'border-[#D6B77A]/55 bg-[#D6B77A]/12 text-[#D6B77A]'
                : 'border-white/15 bg-white/[0.04] text-[#F4F1ED]/60 hover:text-[#F4F1ED]'
            }`}
          >
            <SunMedium className="h-3.5 w-3.5" />
            <span>{studioLight ? 'Showroom Lights: On' : 'Showroom Lights: Low'}</span>
          </button>
        </motion.div>

        {/* Vehicle Switcher Pills */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          {VEHICLES.map((v) => {
            const Icon = v.icon;
            const isSelected = activeVehicle === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  audioEngine.playGlassTap();
                  setActiveVehicle(v.id);
                }}
                className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-5 py-2.5 font-tech text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                  isSelected
                    ? 'border-[#D6B77A]/60 bg-[#D6B77A]/14 text-[#F4F1ED] shadow-[0_0_24px_rgba(214,183,122,0.16)]'
                    : 'border-white/12 bg-white/[0.03] text-[#F4F1ED]/55 hover:border-white/25 hover:text-[#F4F1ED]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#D6B77A]" />
                <span>{v.name}</span>
              </button>
            );
          })}
        </div>

        {/* Two Cinematic Showcase Features */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {VEHICLES.map((vehicle, idx) => {
            const isHighlighted = activeVehicle === vehicle.id;

            return (
              <motion.article
                key={vehicle.id}
                onClick={() => setActiveVehicle(vehicle.id)}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`glass-dark group cursor-pointer overflow-hidden rounded-[2rem] transition-all duration-700 ${
                  isHighlighted
                    ? 'border-[#D6B77A]/52 shadow-[0_28px_85px_rgba(0,0,0,0.68),0_0_32px_rgba(214,183,122,0.08)]'
                    : 'border-white/10 opacity-85 hover:opacity-100'
                }`}
              >
                {/* Wide Automotive Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={`${vehicle.name} inspired automotive scene`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-all duration-1000 ease-out group-hover:scale-106 ${
                      studioLight
                        ? 'brightness-100 contrast-105'
                        : 'brightness-[0.58] contrast-115'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1014] via-[#0E1014]/20 to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full border border-white/18 bg-black/45 px-3.5 py-1 backdrop-blur-md">
                    <span className="font-mono text-[9px] tracking-[0.22em] text-[#F4F1ED]/80 uppercase">
                      {vehicle.environment}
                    </span>
                  </div>
                </div>

                {/* Editorial Spec & Story Card */}
                <div className="p-7 sm:p-9">
                  <p
                    className="font-mono text-[10px] tracking-[0.26em] uppercase"
                    style={{ color: vehicle.accent }}
                  >
                    {vehicle.tag}
                  </p>
                  <h3 className="mt-2 font-tech text-2xl font-semibold tracking-[0.1em] text-[#F4F1ED] sm:text-3xl">
                    {vehicle.name}
                  </h3>
                  <p className="mt-3 font-serif text-xl italic text-[#D6B77A] sm:text-2xl">
                    &ldquo;{vehicle.caption}&rdquo;
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F1ED]/64">
                    {vehicle.narrative}
                  </p>

                  {/* Three Minimal Glass Pillars */}
                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    {vehicle.moodPillars.map((pillar) => (
                      <div
                        key={pillar.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-center"
                      >
                        <span className="block font-mono text-[8px] tracking-[0.2em] text-[#F4F1ED]/42 uppercase">
                          {pillar.label}
                        </span>
                        <span className="mt-1 block font-tech text-[11px] font-medium tracking-[0.06em] text-[#F4F1ED]">
                          {pillar.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
