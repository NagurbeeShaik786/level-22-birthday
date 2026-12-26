import React, { useEffect, useState } from 'react';

interface GlobalBackgroundProps {
  openingActive: boolean;
}

type SectionKey =
  | 'opening'
  | 'hero'
  | 'journey'
  | 'gaming'
  | 'ironman'
  | 'technology'
  | 'lens'
  | 'garage'
  | 'letter'
  | 'unspoken-words'
  | 'finale';

interface OverlayPreset {
  gradient: string;
  blurDesktop: number;
  blurMobile: number;
  saturate: number;
  ambientGlow: string;
}

const PRESETS: Record<SectionKey, OverlayPreset> = {
  opening: {
    gradient:
      'radial-gradient(circle at 50% 42%, rgba(59,24,39,0.72) 0%, rgba(16,9,14,0.82) 60%, rgba(8,9,11,0.92) 100%)',
    blurDesktop: 12,
    blurMobile: 7,
    saturate: 118,
    ambientGlow: 'rgba(197, 139, 154, 0.14)',
  },
  hero: {
    // Reveal more of the original photograph with lighter overlay
    gradient:
      'linear-gradient(180deg, rgba(12,10,15,0.48) 0%, rgba(24,12,19,0.42) 48%, rgba(10,9,13,0.62) 100%)',
    blurDesktop: 4,
    blurMobile: 2,
    saturate: 122,
    ambientGlow: 'rgba(214, 183, 122, 0.16)',
  },
  journey: {
    gradient:
      'linear-gradient(180deg, rgba(10,9,13,0.62) 0%, rgba(36,16,26,0.58) 50%, rgba(10,9,13,0.68) 100%)',
    blurDesktop: 10,
    blurMobile: 6,
    saturate: 120,
    ambientGlow: 'rgba(197, 139, 154, 0.11)',
  },
  gaming: {
    // Slightly darker charcoal with subtle blue & violet atmosphere
    gradient:
      'radial-gradient(circle at 20% 30%, rgba(29,78,216,0.22) 0%, rgba(12,12,18,0.76) 55%, rgba(8,9,12,0.82) 100%)',
    blurDesktop: 12,
    blurMobile: 6,
    saturate: 115,
    ambientGlow: 'rgba(109, 40, 217, 0.18)',
  },
  ironman: {
    // Restrained red and champagne gold lighting over the persistent photo
    gradient:
      'radial-gradient(circle at 50% 45%, rgba(181,31,43,0.26) 0%, rgba(18,10,13,0.76) 56%, rgba(8,9,11,0.84) 100%)',
    blurDesktop: 12,
    blurMobile: 6,
    saturate: 118,
    ambientGlow: 'rgba(214, 183, 122, 0.16)',
  },
  technology: {
    // Subtle dark NVIDIA green accents
    gradient:
      'radial-gradient(circle at 82% 40%, rgba(118,185,0,0.14) 0%, rgba(11,13,15,0.76) 54%, rgba(8,9,11,0.82) 100%)',
    blurDesktop: 11,
    blurMobile: 6,
    saturate: 115,
    ambientGlow: 'rgba(118, 185, 0, 0.1)',
  },
  lens: {
    // Reduced darkness so the photographic atmosphere shines artistically
    gradient:
      'linear-gradient(180deg, rgba(16,12,16,0.52) 0%, rgba(28,18,22,0.48) 52%, rgba(12,10,14,0.58) 100%)',
    blurDesktop: 6,
    blurMobile: 4,
    saturate: 124,
    ambientGlow: 'rgba(214, 183, 122, 0.12)',
  },
  garage: {
    // Darker cinematic showroom overlay
    gradient:
      'linear-gradient(180deg, rgba(8,9,11,0.74) 0%, rgba(14,12,16,0.72) 50%, rgba(8,9,11,0.78) 100%)',
    blurDesktop: 13,
    blurMobile: 7,
    saturate: 110,
    ambientGlow: 'rgba(214, 183, 122, 0.1)',
  },
  letter: {
    // Deep burgundy & warm gold for heartfelt readability
    gradient:
      'linear-gradient(180deg, rgba(24,10,17,0.72) 0%, rgba(59,24,39,0.68) 50%, rgba(22,10,17,0.76) 100%)',
    blurDesktop: 14,
    blurMobile: 8,
    saturate: 120,
    ambientGlow: 'rgba(214, 183, 122, 0.14)',
  },
  'unspoken-words': {
    // Rich deep burgundy & warm champagne glass mood
    gradient:
      'linear-gradient(180deg, rgba(28,11,20,0.74) 0%, rgba(46,18,30,0.72) 50%, rgba(18,9,15,0.76) 100%)',
    blurDesktop: 14,
    blurMobile: 8,
    saturate: 122,
    ambientGlow: 'rgba(197, 139, 154, 0.14)',
  },
  finale: {
    // Reveal more of the original photograph again with soft golden glow
    gradient:
      'radial-gradient(circle at 50% 42%, rgba(214,183,122,0.16) 0%, rgba(24,12,20,0.44) 55%, rgba(8,9,11,0.66) 100%)',
    blurDesktop: 5,
    blurMobile: 3,
    saturate: 126,
    ambientGlow: 'rgba(214, 183, 122, 0.2)',
  },
};

const OBSERVED_IDS: Exclude<SectionKey, 'opening'>[] = [
  'hero',
  'journey',
  'gaming',
  'ironman',
  'technology',
  'lens',
  'garage',
  'letter',
  'unspoken-words',
  'finale',
];

export const GlobalBackground: React.FC<GlobalBackgroundProps> = ({
  openingActive,
}) => {
  const [activeKey, setActiveKey] = useState<Exclude<SectionKey, 'opening'>>('hero');
  const [isMobile, setIsMobile] = useState(false);
  const [haloOffset, setHaloOffset] = useState(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || isMobile) return;
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? window.scrollY / docHeight : 0;
      setHaloOffset((ratio - 0.5) * 32);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMobile]);

  useEffect(() => {
    const elements = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.id as Exclude<SectionKey, 'opening'>;
          setActiveKey(id);
        }
      },
      {
        rootMargin: '-28% 0px -28% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentKey: SectionKey = openingActive ? 'opening' : activeKey;
  const preset = PRESETS[currentKey];
  const blurAmount = isMobile ? preset.blurMobile : preset.blurDesktop;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08090B]"
    >
      {/* LAYER 1 — Crisp Original Global Photograph (No heavy blur directly on image) */}
      <img
        src="/photos/global-background.jpg"
        alt=""
        decoding="async"
        fetchPriority="high"
        className="global-bg-img absolute inset-0 h-full w-full select-none"
      />

      {/* LAYER 2 — Separate Translucent Frosted Veil + Section-Adaptive Color Overlay */}
      <div
        className="global-frosted-veil absolute inset-0"
        style={{
          background: preset.gradient,
          backdropFilter: `blur(${blurAmount}px) saturate(${preset.saturate}%)`,
          WebkitBackdropFilter: `blur(${blurAmount}px) saturate(${preset.saturate}%)`,
        }}
      />

      {/* LAYER 3 — Subtle Soft Champagne / Burgundy Ambient Light Movement */}
      <div
        className="absolute -top-24 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full blur-[150px] transition-colors duration-1000"
        style={{
          backgroundColor: preset.ambientGlow,
          transform: `translate(-50%, ${haloOffset}px)`,
        }}
      />

      {/* Subtle Framing Vignette to Keep Typography Effortlessly Crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(8,9,11,0.52) 100%)',
        }}
      />
    </div>
  );
};
