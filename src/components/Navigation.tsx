import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Level 22' },
  { id: 'journey', label: 'Journey' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'ironman', label: 'Reactor' },
  { id: 'technology', label: 'Tech' },
  { id: 'lens', label: 'Lens' },
  { id: 'garage', label: 'Garage' },
  { id: 'letter', label: 'Letter' },
];

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);

      // Determine active section
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 180) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          <div
            className={`flex w-full items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
              scrolled
                ? 'glass-dark'
                : 'border border-transparent bg-transparent'
            }`}
          >
            {/* Brand Wordmark */}
            <button
              type="button"
              onClick={() => scrollTo('hero')}
              className="group flex cursor-pointer items-center gap-2.5 text-left"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6B77A] shadow-[0_0_12px_rgba(214,183,122,0.8)] transition-transform duration-300 group-hover:scale-125" />
              <span className="font-tech text-xs font-medium tracking-[0.28em] text-[#F4F1ED] uppercase">
                Level 22
              </span>
            </button>

            {/* Desktop Links */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                      isActive
                        ? 'text-[#D6B77A]'
                        : 'text-[#F4F1ED]/60 hover:text-[#F4F1ED]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        className="absolute inset-0 -z-10 rounded-full border border-[#D6B77A]/30 bg-[#D6B77A]/10"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Edition Date Badge / Mobile Menu Trigger */}
            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-[10px] tracking-[0.22em] text-[#D6B77A]/80 uppercase sm:inline">
                27 · 12 · 2026
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F4F1ED] lg:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 h-[2px] bg-transparent"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#3B1827] via-[#D6B77A] to-[#C58B9A] shadow-[0_0_12px_rgba(214,183,122,0.55)] transition-transform duration-150"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl p-4 glass-panel-strong lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`cursor-pointer rounded-2xl px-4 py-3 text-left font-tech text-xs tracking-[0.22em] uppercase transition ${
                    activeId === item.id
                      ? 'bg-[#D6B77A]/15 text-[#D6B77A]'
                      : 'text-[#F4F1ED]/75 hover:bg-white/5 hover:text-[#F4F1ED]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
