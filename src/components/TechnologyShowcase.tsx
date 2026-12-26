import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Smartphone, Sparkles, Zap } from 'lucide-react';

interface TechCardData {
  id: string;
  brand: string;
  category: string;
  message: string;
  detail: string;
  extra?: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  highlightGreen: boolean;
}

const TECH_CARDS: TechCardData[] = [
  {
    id: 'iqoo',
    brand: 'iQOO',
    category: 'High-Performance Mobile',
    message: "Speed is not just a feature. It's a lifestyle.",
    detail:
      'Engineered for split-second responsiveness, sustained frame rates, and flagship momentum — built for those who love power without hesitation.',
    image: '/images/tech-iqoo.jpg',
    icon: Zap,
    highlightGreen: true,
  },
  {
    id: 'xiaomi',
    brand: 'XIAOMI',
    category: 'Flagship Craft & Optics',
    message: 'Innovation. Performance. Possibilities.',
    detail:
      'Where refined industrial design meets ambitious mobile photography and everyday intelligence — putting creative power straight into your hands.',
    image: '/images/tech-xiaomi.jpg',
    icon: Smartphone,
    highlightGreen: false,
  },
  {
    id: 'nvidia',
    brand: 'NVIDIA',
    category: 'Graphics & AI Computing',
    message: 'Where imagination meets computing power.',
    detail:
      'From real-time ray tracing to accelerated artificial intelligence, modern silicon is turning the wildest visions into tangible breakthroughs.',
    extra:
      'Inspired by the people who turn ambitious ideas into groundbreaking technology — including pioneers like Jensen Huang.',
    image: '/images/tech-nvidia.jpg',
    icon: Cpu,
    highlightGreen: true,
  },
];

export const TechnologyShowcase: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<{ id: string | null; rx: number; ry: number }>({
    id: null,
    rx: 0,
    ry: 0,
  });

  const handleCardMove = (id: string, e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ id, rx: -py * 6, ry: px * 6 });
  };

  const resetCardTilt = () => {
    setHoveredId(null);
    setTilt({ id: null, rx: 0, ry: 0 });
  };

  return (
    <section
      id="technology"
      className="relative overflow-hidden bg-transparent px-6 py-28 sm:px-10 sm:py-36"
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Subtle NVIDIA-inspired Green Tech Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[540px] w-[540px] rounded-full bg-[#76B900]/[0.09] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-[420px] w-[420px] rounded-full bg-[#76B900]/[0.05] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#76B900]/35 bg-[#76B900]/10 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#76B900]" />
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#9BE02A] uppercase">
              Chapter IV · Performance & AI
            </span>
          </div>

          <h2 className="font-tech text-3xl font-semibold tracking-[0.03em] text-[#F4F1ED] sm:text-5xl">
            BUILT DIFFERENT.{' '}
            <span className="text-[#76B900]">THINKING BIG.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F4F1ED]/60 sm:text-base">
            Celebrating the precision engineering, flagship hardware, and AI imagination that keep pushing tomorrow forward.
          </p>
        </motion.div>

        {/* Three Interactive Glass Showcase Cards */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {TECH_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isActive = hoveredId === card.id;

            return (
              <motion.article
                key={card.id}
                onMouseEnter={() => setHoveredId(card.id)}
                onMouseMove={(e) => handleCardMove(card.id, e)}
                onMouseLeave={resetCardTilt}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transform:
                    tilt.id === card.id
                      ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
                      : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
                }}
                className={`glass-dark group relative flex h-full flex-col overflow-hidden rounded-3xl transition-[border-color,box-shadow,transform] duration-300 ${
                  isActive
                    ? card.highlightGreen
                      ? 'border-[#76B900]/55 shadow-[0_24px_68px_rgba(118,185,0,0.18)]'
                      : 'border-[#D6B77A]/50 shadow-[0_24px_68px_rgba(214,183,122,0.14)]'
                    : 'border-white/12'
                }`}
              >
                {/* Keynote Bottom Accent Hairline */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-8 bottom-0 h-[1.5px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                    card.highlightGreen
                      ? 'bg-gradient-to-r from-transparent via-[#76B900] to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent'
                  }`}
                />
                {/* Product Visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1014]">
                  <img
                    src={card.image}
                    alt={`${card.brand} inspired studio product photography`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-107"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent" />
                  <div
                    className={`absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md ${
                      card.highlightGreen
                        ? 'border-[#76B900]/45 bg-[#76B900]/15 text-[#9BE02A]'
                        : 'border-[#D6B77A]/40 bg-[#D6B77A]/12 text-[#D6B77A]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                {/* Copy Content */}
                <div className="flex flex-1 flex-col p-7">
                  <span
                    className={`font-mono text-[10px] tracking-[0.24em] uppercase ${
                      card.highlightGreen ? 'text-[#76B900]' : 'text-[#D6B77A]'
                    }`}
                  >
                    {card.category}
                  </span>

                  <h3 className="mt-2 font-tech text-2xl font-semibold tracking-[0.1em] text-[#F4F1ED]">
                    {card.brand}
                  </h3>

                  <p className="mt-3 font-editorial text-xl italic leading-snug text-[#F4F1ED]/90">
                    &ldquo;{card.message}&rdquo;
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#F4F1ED]/60">
                    {card.detail}
                  </p>

                  {card.extra && (
                    <div className="mt-5 rounded-2xl border border-[#76B900]/24 bg-[#76B900]/[0.06] p-4">
                      <p className="font-mono text-[9px] tracking-[0.22em] text-[#76B900] uppercase">
                        Tribute · Jensen Huang
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#F4F1ED]/75">
                        {card.extra}
                      </p>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-10 text-center font-mono text-[10px] tracking-[0.16em] text-[#F4F1ED]/30">
          Independent creative tribute celebrating technology. No official affiliation with or endorsement by any brand referenced.
        </p>
      </div>
    </section>
  );
};
