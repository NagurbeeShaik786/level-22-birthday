import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { Cpu, Power, ShieldCheck, Zap } from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';
import { audioEngine } from '../utils/ambientAudio';

export const IronManExperience: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reactorWrapRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [powered, setPowered] = useState(false);
  const [powerPercent, setPowerPercent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setPowered(true);
  }, [inView]);

  useEffect(() => {
    if (!powered) {
      setPowerPercent(0);
      return;
    }
    let current = 0;
    const interval = window.setInterval(() => {
      current += 2;
      if (current >= 100) {
        current = 100;
        window.clearInterval(interval);
      }
      setPowerPercent(current);
    }, 28);
    return () => window.clearInterval(interval);
  }, [powered]);

  const handleReignite = () => {
    audioEngine.playCorePowerUp();
    if (reactorWrapRef.current) {
      gsap.fromTo(
        reactorWrapRef.current,
        { scale: 0.88, rotate: -18 },
        {
          scale: 1,
          rotate: 0,
          duration: 1.15,
          ease: 'elastic.out(1, 0.55)',
        }
      );
    }
    setPowered(false);
    window.setTimeout(() => setPowered(true), 120);
  };

  return (
    <section
      id="ironman"
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent px-6 py-28 sm:px-10 sm:py-36"
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Metallic Red & Gold Energy Field */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: powered ? 1 : 0.2, scale: powered ? 1 : 0.8 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(214,183,122,0.22) 0%, rgba(181,31,43,0.28) 42%, transparent 72%)',
        }}
      />

      {/* Technical Scanning Line */}
      <div
        aria-hidden="true"
        className="hud-scanline pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D6B77A]/55 to-transparent"
      />

      <ParticleBackground mode="ironman" className="opacity-75" />

      {/* Subtle Corner HUD Brackets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-6 hidden border border-[#B51F2B]/15 md:block">
        <span className="absolute -left-px -top-px h-6 w-6 border-l-2 border-t-2 border-[#D6B77A]/70" />
        <span className="absolute -right-px -top-px h-6 w-6 border-r-2 border-t-2 border-[#D6B77A]/70" />
        <span className="absolute -bottom-px -left-px h-6 w-6 border-b-2 border-l-2 border-[#B51F2B]/70" />
        <span className="absolute -bottom-px -right-px h-6 w-6 border-b-2 border-r-2 border-[#B51F2B]/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="mb-4 font-mono text-[10px] tracking-[0.34em] text-[#B51F2B] uppercase">
            Chapter III · Engineering Aesthetic
          </p>
          <h2 className="font-tech text-3xl font-bold tracking-[0.06em] text-stark-gradient sm:text-5xl md:text-6xl">
            GENIUS. TECHNOLOGY. DETERMINATION.
          </h2>
          <p className="mt-4 font-mono text-xs tracking-[0.26em] text-[#D6B77A]/90 uppercase">
            {powerPercent < 100
              ? `POWERING UP LEVEL 22... ${powerPercent}%`
              : 'LEVEL 22 CORE ONLINE · 100%'}
          </p>
        </motion.div>

        {/* Centerpiece + Floating HUD Panels */}
        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Holographic Telemetry Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="order-2 space-y-4 lg:order-1 lg:col-span-3"
          >
            {[
              { icon: Cpu, label: 'MINDSET', value: 'ARCHITECT MODE' },
              { icon: Zap, label: 'OUTPUT', value: `${powerPercent}% IGNITED` },
              { icon: ShieldCheck, label: 'PROTOCOL', value: 'MARK XXII' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-stark rounded-2xl px-5 py-4 transition-all duration-300 hover:border-[#D6B77A]/50"
              >
                <div className="flex items-center gap-2 text-[#D6B77A]">
                  <stat.icon className="h-3.5 w-3.5" />
                  <span className="font-mono text-[9px] tracking-[0.24em] text-[#F4F1ED]/55 uppercase">
                    {stat.label}
                  </span>
                </div>
                <p className="mt-1.5 font-tech text-xs font-semibold tracking-[0.18em] text-[#F4F1ED] uppercase">
                  {stat.value}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Animated Circular Futuristic Energy Core */}
          <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-6">
            <div
              ref={reactorWrapRef}
              className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px]"
            >
              {/* Expanding Radial Pulse Rings */}
              {powered && (
                <>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.45, opacity: 0.7 }}
                    animate={{ scale: 1.25, opacity: 0 }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-4 rounded-full border border-[#D6B77A]/40"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.45, opacity: 0.55 }}
                    animate={{ scale: 1.32, opacity: 0 }}
                    transition={{
                      duration: 3.4,
                      delay: 1.7,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                    className="absolute inset-4 rounded-full border border-[#B51F2B]/45"
                  />
                </>
              )}

              {/* Precision Multi-Layer SVG Reactor */}
              <svg
                viewBox="0 0 360 360"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Futuristic rotating circular energy reactor core"
              >
                <defs>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF6DC" stopOpacity="0.98" />
                    <stop offset="28%" stopColor="#D6B77A" stopOpacity="0.88" />
                    <stop offset="62%" stopColor="#B51F2B" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#08090B" stopOpacity="0" />
                  </radialGradient>
                  <filter id="reactorBlur">
                    <feGaussianBlur stdDeviation="5" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Central Glow Disc */}
                <circle
                  cx="180"
                  cy="180"
                  r={powered ? 150 : 60}
                  fill="url(#coreGlow)"
                  className="transition-all duration-1000 ease-out"
                />

                {/* Outer Segmented Ring (Slow Clockwise) */}
                <g className="spin-slow" style={{ transformOrigin: '180px 180px' }}>
                  <circle
                    cx="180"
                    cy="180"
                    r="164"
                    fill="none"
                    stroke="#D6B77A"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                    strokeDasharray="18 10 4 10"
                  />
                  {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i * 30 * Math.PI) / 180;
                    const x1 = 180 + Math.cos(angle) * 148;
                    const y1 = 180 + Math.sin(angle) * 148;
                    const x2 = 180 + Math.cos(angle) * 158;
                    const y2 = 180 + Math.sin(angle) * 158;
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={i % 3 === 0 ? '#D6B77A' : '#B51F2B'}
                        strokeWidth={i % 3 === 0 ? 2.5 : 1.4}
                        strokeOpacity="0.85"
                      />
                    );
                  })}
                </g>

                {/* Middle Technical Ring (Counter-Clockwise) */}
                <g className="spin-reverse" style={{ transformOrigin: '180px 180px' }}>
                  <circle
                    cx="180"
                    cy="180"
                    r="128"
                    fill="none"
                    stroke="#B51F2B"
                    strokeOpacity="0.65"
                    strokeWidth="2.2"
                    strokeDasharray="44 16 12 16"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="112"
                    fill="none"
                    stroke="#D6B77A"
                    strokeOpacity="0.4"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                </g>

                {/* Inner Reactor Turbine Ring */}
                <g className="spin-medium" style={{ transformOrigin: '180px 180px' }}>
                  <circle
                    cx="180"
                    cy="180"
                    r="86"
                    fill="none"
                    stroke="#F4F1ED"
                    strokeOpacity="0.72"
                    strokeWidth="3"
                    strokeDasharray="20 14"
                    filter="url(#reactorBlur)"
                  />
                  {Array.from({ length: 8 }).map((_, i) => {
                    const angle = (i * 45 * Math.PI) / 180;
                    const cx = 180 + Math.cos(angle) * 70;
                    const cy = 180 + Math.sin(angle) * 70;
                    return (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r="3"
                        fill="#D6B77A"
                        fillOpacity="0.92"
                      />
                    );
                  })}
                </g>

                {/* Core Ring */}
                <circle
                  cx="180"
                  cy="180"
                  r="48"
                  fill="#0B0B0D"
                  fillOpacity="0.7"
                  stroke="#D6B77A"
                  strokeWidth="2.2"
                  filter="url(#reactorBlur)"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="34"
                  fill={powered ? '#FFF3D0' : '#3B1827'}
                  fillOpacity={powered ? 0.92 : 0.45}
                  className="transition-all duration-1000"
                  filter="url(#reactorBlur)"
                />
              </svg>

              {/* Center Typography Overlay */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-tech text-2xl font-bold tracking-[0.14em] text-[#08090B] sm:text-3xl">
                  22
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReignite}
              className="mt-8 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#D6B77A]/45 bg-[#B51F2B]/18 px-6 py-2.5 font-tech text-[11px] font-medium tracking-[0.22em] text-[#F4F1ED] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#D6B77A] hover:bg-[#B51F2B]/32 hover:shadow-[0_0_28px_rgba(181,31,43,0.38)]"
            >
              <Power className="h-3.5 w-3.5 text-[#D6B77A]" />
              <span>Re-Ignite Core</span>
            </button>
          </div>

          {/* Right Statement & Tribute Panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="order-3 lg:col-span-3"
          >
            <div className="glass-stark rounded-3xl p-6">
              <p className="font-mono text-[9px] tracking-[0.26em] text-[#D6B77A] uppercase">
                Tribute Transmission
              </p>
              <p className="mt-4 font-tech text-sm font-medium leading-relaxed tracking-[0.06em] text-[#F4F1ED]">
                THE FUTURE IS BUILT BY THOSE WHO DARE TO DREAM.
              </p>
              <div className="my-4 h-px bg-gradient-to-r from-[#B51F2B]/60 via-[#D6B77A]/40 to-transparent" />
              <p className="text-xs leading-relaxed text-[#F4F1ED]/70">
                Some characters entertain us. Some characters inspire us.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#F4F1ED]/70">
                Tony Stark reminds us that intelligence, imagination, courage and determination can turn impossible ideas into extraordinary realities.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Final Statement Banner */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.95, delay: 0.1 }}
          className="mt-16 text-center"
        >
          <p className="font-tech text-lg font-medium tracking-[0.24em] text-[#D6B77A] uppercase sm:text-2xl">
            STAY CURIOUS. THINK BIG. BUILD YOUR OWN LEGACY.
          </p>
          <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-[#F4F1ED]/30">
            Original futuristic engineering interface inspired by sci-fi cinema. No official footage or audio used.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
