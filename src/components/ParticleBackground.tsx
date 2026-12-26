import React, { useEffect, useRef } from 'react';

export type ParticleMode = 'opening' | 'hero' | 'ironman' | 'heart' | 'final';

interface ParticleBackgroundProps {
  mode: ParticleMode;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  alphaDir: number;
  kind: 'dust' | 'petal' | 'spark';
  rotation: number;
  rotSpeed: number;
  color: string;
}

export const ParticleBackground: React.FC<ParticleBackgroundProps> = ({
  mode,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const baseCount =
      mode === 'opening' || mode === 'final'
        ? isMobile
          ? 28
          : 54
        : mode === 'ironman'
          ? isMobile
            ? 24
            : 44
          : isMobile
            ? 18
            : 32;

    const createParticle = (): Particle => {
      const hasPetals = mode === 'opening' || mode === 'final';
      const isPetal = hasPetals && Math.random() < 0.28;
      const isSpark = mode === 'ironman';

      let color = '#D6B77A';
      if (isPetal) {
        color = Math.random() < 0.65 ? '#C58B9A' : '#7E2E46';
      } else if (isSpark) {
        color = Math.random() < 0.55 ? '#D6B77A' : '#B51F2B';
      } else if (mode === 'heart') {
        color = Math.random() < 0.72 ? '#D6B77A' : '#C58B9A';
      }

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: isPetal
          ? (Math.random() - 0.5) * 0.48 + 0.14
          : (Math.random() - 0.5) * (isSpark ? 0.45 : 0.22),
        vy: isPetal
          ? Math.random() * 0.45 + 0.28
          : -Math.random() * (isSpark ? 0.52 : 0.22) - 0.06,
        size: isPetal ? Math.random() * 5.5 + 3.5 : Math.random() * 2.1 + 0.7,
        opacity: Math.random() * 0.55 + 0.18,
        alphaDir: Math.random() < 0.5 ? 1 : -1,
        kind: isPetal ? 'petal' : isSpark ? 'spark' : 'dust',
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        color,
      };
    };

    const particles: Particle[] = Array.from({ length: baseCount }, createParticle);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.rotSpeed;

          p.opacity += p.alphaDir * 0.004;
          if (p.opacity >= 0.78 || p.opacity <= 0.14) {
            p.alphaDir *= -1;
          }

          if (p.kind === 'petal') {
            p.x += Math.sin(p.y * 0.015) * 0.28;
          }

          if (p.y < -20) {
            p.y = height + 16;
            p.x = Math.random() * width;
          } else if (p.y > height + 24) {
            p.y = -18;
            p.x = Math.random() * width;
          }
          if (p.x < -24) p.x = width + 18;
          if (p.x > width + 24) p.x = -18;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = Math.max(0.05, Math.min(0.85, p.opacity));

        if (p.kind === 'petal') {
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.54, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.4);
          glow.addColorStop(0, p.color);
          glow.addColorStop(1, 'transparent');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
