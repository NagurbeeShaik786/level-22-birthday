import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Feather,
  Heart,
  MailOpen,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';
import { audioEngine } from '../utils/ambientAudio';

const MEMORY_PHOTO = '/photos/shared-memory.jpg';

interface LetterChapter {
  id: string;
  label: string;
  eyebrow: string;
  title?: string;
  photoBrightness: string;
  photoOverlay: string;
  bgDim: string;
  haloColor: string;
  extraGoldParticles?: boolean;
  paragraphs: {
    text: string;
    handwritten?: boolean;
    subtle?: boolean;
  }[];
  isFinal?: boolean;
}

const CHAPTERS: LetterChapter[] = [
  {
    id: 'opening',
    label: '01 · Unspoken',
    eyebrow: 'TO SOMEONE WHO MEANS MORE THAN WORDS CAN EVER EXPLAIN...',
    photoBrightness: 'brightness-[0.84] contrast-[1.03]',
    photoOverlay:
      'linear-gradient(180deg, rgba(59,24,39,0.22) 0%, rgba(8,9,11,0.34) 100%)',
    bgDim: 'rgba(22, 9, 16, 0.78)',
    haloColor: 'rgba(197, 139, 154, 0.16)',
    paragraphs: [
      {
        text: 'There are some things I have always wanted to tell you, but somehow, I never find the right words to say them out loud.',
      },
      {
        text: 'I still do not know how to properly explain how important you are in my life.',
      },
      {
        text: 'Maybe I am not always the best person in your life. Maybe my behaviour has hurt you sometimes, maybe I have made mistakes, and maybe there have been moments when you felt like scolding me or walking away.',
        subtle: true,
      },
      {
        text: 'I know I am not perfect.',
        handwritten: true,
      },
      {
        text: 'But one thing I want you to understand is that my care for you has always been genuine.',
      },
    ],
  },
  {
    id: 'bond',
    label: '02 · The Bond',
    eyebrow: 'EVEN WHEN THINGS ARE DIFFICULT',
    photoBrightness: 'brightness-[0.76] contrast-[1.04]',
    photoOverlay:
      'linear-gradient(180deg, rgba(36,12,24,0.38) 0%, rgba(8,9,11,0.46) 100%)',
    bgDim: 'rgba(18, 8, 13, 0.84)',
    haloColor: 'rgba(197, 139, 154, 0.1)',
    paragraphs: [
      {
        text: 'I do not know why I became so emotionally attached to you, or why I want you in my life so much. I only know that having you around makes me happy in ways I cannot easily explain.',
      },
      {
        text: 'Even when things become difficult, I do not want to give up on the bond we share. I want to understand you better, work on myself, and be someone who brings happiness into your life rather than hurt.',
      },
      {
        text: 'I know I may not always be standing beside you when you achieve something great, when everyone celebrates your success, or when the whole world feels proud of you.',
        subtle: true,
      },
      {
        text: 'But when life gets hard — when plans fall apart, when you face failures, or when everything feels against you — I want you to know that I will always wish to stand beside you.',
      },
      {
        text: 'I am ready to do whatever I reasonably can to see you become the successful, peaceful, and happy person you dream of becoming.',
      },
      {
        text: 'I never want to see you defeated by circumstances. I want to see you rise, achieve your dreams, and become someone whose journey makes everyone proud.',
      },
      {
        text: 'And I am quietly waiting for that day.',
        handwritten: true,
      },
    ],
  },
  {
    id: 'past-year',
    label: '03 · This Year',
    eyebrow: 'FROM JANUARY 1 UNTIL TODAY',
    title: 'About the Past Year',
    photoBrightness: 'brightness-[1.03] contrast-[1.02]',
    photoOverlay:
      'linear-gradient(180deg, rgba(214,183,122,0.12) 0%, rgba(28,12,18,0.14) 100%)',
    bgDim: 'rgba(26, 12, 18, 0.64)',
    haloColor: 'rgba(214, 183, 122, 0.22)',
    extraGoldParticles: true,
    paragraphs: [
      {
        text: 'Everything that happened in my life last year, and throughout this entire year from January 1 until today, has meant more to me than I can ever put into words.',
      },
      {
        text: 'So many of my dreams and hopes finally began to feel real — and you have been a meaningful part of that journey.',
      },
      {
        text: 'Some of the things I once only imagined started becoming possible because of your support, your encouragement, and simply your presence.',
      },
      {
        text: 'I genuinely do not know how to thank you enough for that.',
        handwritten: true,
      },
      {
        text: 'Thank you for being there for me.\nThank you for standing beside me during difficult moments.\nThank you for supporting me when things were not going well.\nThank you for believing in me and being part of memories I will carry for the rest of my life.',
      },
      {
        text: 'Maybe I do not express my gratitude the right way. Maybe I hesitate or miss the right words. Please believe me when I say I am truly grateful for everything.',
      },
    ],
  },
  {
    id: 'future',
    label: '04 · Your Future',
    eyebrow: 'AS YOU STEP INTO 22',
    title: 'About Your Future',
    photoBrightness: 'brightness-[1.02] contrast-[1.02]',
    photoOverlay:
      'linear-gradient(180deg, rgba(214,183,122,0.16) 0%, rgba(36,16,24,0.16) 100%)',
    bgDim: 'rgba(28, 14, 20, 0.66)',
    haloColor: 'rgba(214, 183, 122, 0.26)',
    extraGoldParticles: true,
    paragraphs: [
      {
        text: 'Now, as you turn 22, I have one of the biggest wishes for you.',
      },
      {
        text: 'May you find the right person — someone who truly understands you, values you, respects you, and brings genuine peace and happiness into your life.',
      },
      {
        text: 'Even if some relationships or choices do not work out along the way, never lose hope in finding someone who genuinely understands your heart.',
      },
      {
        text: 'You deserve a beautiful future, a meaningful relationship, and a life full of real happiness.',
        handwritten: true,
      },
      {
        text: 'I wish you success in every direction you choose. May your dreams take shape, may your efforts bring the rewards you deserve, and may you never lose the courage to begin again after any setback.',
      },
      {
        text: 'And whenever you reach a new milestone, I hope you pause, look back, and smile at how far you have come.',
      },
    ],
  },
  {
    id: 'understanding',
    label: '05 · Between Us',
    eyebrow: 'NO PRESSURE. ONLY HONESTY.',
    title: 'The Thing I Want You to Understand',
    photoBrightness: 'brightness-[0.88] contrast-[1.02]',
    photoOverlay:
      'linear-gradient(180deg, rgba(59,24,39,0.2) 0%, rgba(12,8,12,0.3) 100%)',
    bgDim: 'rgba(22, 10, 17, 0.76)',
    haloColor: 'rgba(197, 139, 154, 0.16)',
    paragraphs: [
      {
        text: 'Maybe I am not always good at expressing what I feel. Maybe my emotions sometimes come out the wrong way.',
      },
      {
        text: 'Maybe there are moments when I need you to understand me a little more, just as I am trying every day to understand you.',
      },
      {
        text: 'I do not expect you to be perfect. I do not expect everything to always go my way.',
        subtle: true,
      },
      {
        text: 'I only hope we can understand each other better, speak honestly, and never forget the quiet value of the bond we share.',
      },
      {
        text: 'I want to keep becoming a better person — not only for myself, but for the people who truly matter to me.',
      },
      {
        text: 'And you are one of those people.',
        handwritten: true,
      },
    ],
  },
  {
    id: 'final',
    label: '06 · Final Words',
    eyebrow: 'FROM MY HEART TO YOURS',
    title: 'Final Words',
    photoBrightness: 'brightness-[1.06] contrast-[1.02]',
    photoOverlay:
      'linear-gradient(180deg, rgba(214,183,122,0.08) 0%, rgba(28,12,20,0.1) 100%)',
    bgDim: 'rgba(22, 10, 16, 0.56)',
    haloColor: 'rgba(214, 183, 122, 0.24)',
    extraGoldParticles: true,
    paragraphs: [
      {
        text: 'I love you so much — more than I can ever properly express.',
      },
      {
        text: 'Sometimes I carry a thousand feelings in my heart, yet when I try to say them out loud, I cannot find even one right sentence. So today, I am leaving them here.',
      },
      {
        text: 'I hope you understand at least a little of what you mean to me.',
      },
      {
        text: 'Thank you for being part of my life.\nThank you for the memories.\nThank you for the support.\nThank you for giving me reasons to dream bigger.\nAnd most importantly, thank you for being you.',
      },
      {
        text: 'Whatever the future holds, I genuinely wish to see you happy, peaceful, and successful. I will always be cheering for you.',
      },
      {
        text: 'With all the love I cannot put into words...',
        handwritten: true,
      },
    ],
    isFinal: true,
  },
];

type SectionStage = 'prelude' | 'envelope' | 'letter' | 'memory-reveal';

const PRELUDE_PHRASES = [
  'Some photographs capture more than faces...',
  'They capture moments, memories and people who become important parts of our lives.',
  'THIS IS ONE OF THOSE MEMORIES.',
];

export const UnspokenWords: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  const [stage, setStage] = useState<SectionStage>('prelude');
  const [preludeStep, setPreludeStep] = useState(0);
  const [flapOpen, setFlapOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [readAll, setReadAll] = useState(false);

  const currentChapter = CHAPTERS[activeIndex];

  // Gentle auto-progression of the Cinematic Memory Reveal once section is in view
  useEffect(() => {
    if (!inView || stage !== 'prelude') return;
    if (preludeStep >= 2) return;
    const timings = [2800, 3400];
    const timer = window.setTimeout(() => {
      setPreludeStep((prev) => prev + 1);
    }, timings[preludeStep] ?? 3000);
    return () => window.clearTimeout(timer);
  }, [inView, stage, preludeStep]);

  const handleEnterEnvelope = () => {
    audioEngine.playGlassTap();
    setStage('envelope');
  };

  const handleOpenEnvelope = () => {
    if (flapOpen) return;
    audioEngine.playGlassTap();
    setFlapOpen(true);
    window.setTimeout(() => {
      setStage('letter');
    }, 920);
  };

  const goNext = () => {
    audioEngine.playGlassTap();
    if (activeIndex < CHAPTERS.length - 1) {
      setActiveIndex((prev) => prev + 1);
    }
  };

  const goPrev = () => {
    audioEngine.playGlassTap();
    if (activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  const handleShowFinalMemory = () => {
    audioEngine.playGlassTap();
    setStage('memory-reveal');
  };

  const scrollToFinale = () => {
    audioEngine.playGlassTap();
    const el = document.getElementById('finale');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Dynamic background lighting values based on stage & chapter
  const ambientBgDim =
    stage === 'letter' && !readAll
      ? currentChapter.bgDim
      : stage === 'memory-reveal'
        ? 'rgba(20, 9, 15, 0.62)'
        : 'rgba(24, 10, 17, 0.72)';

  const ambientHalo =
    stage === 'letter' && !readAll
      ? currentChapter.haloColor
      : stage === 'memory-reveal'
        ? 'rgba(214, 183, 122, 0.24)'
        : 'rgba(197, 139, 154, 0.16)';

  const isGoldBoost =
    stage === 'memory-reveal' ||
    (stage === 'letter' && !readAll && Boolean(currentChapter.extraGoldParticles));

  return (
    <section
      id="unspoken-words"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-transparent px-6 py-28 sm:px-10 sm:py-36"
    >
      <div aria-hidden="true" className="section-hairline absolute left-0 right-0 top-0" />
      {/* Subtle Shared Memory Layer Harmonized Over Persistent Global Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src={MEMORY_PHOTO}
          alt=""
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full object-cover object-center opacity-[0.26] blur-[14px] sm:blur-[18px]"
        />
        {/* Dynamic Dark Burgundy Overlay */}
        <motion.div
          animate={{ backgroundColor: ambientBgDim }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0 opacity-65"
        />
        {/* Warm Champagne-Gold Top-Center Lighting */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 24%, rgba(214,183,122,0.16) 0%, rgba(59,24,39,0.18) 48%, transparent 88%)',
          }}
        />
      </div>

      {/* Dynamic Mood Halo */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: ambientHalo }}
        transition={{ duration: 1.3, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
      />

      {/* Subtle Floating Golden Particles & Rose Petals */}
      <ParticleBackground
        mode={isGoldBoost ? 'final' : 'heart'}
        className={`transition-opacity duration-1000 ${isGoldBoost ? 'opacity-85' : 'opacity-52'}`}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6B77A]/32 bg-[#2B121E]/45 px-4 py-1.5 backdrop-blur-md">
            <Feather className="h-3.5 w-3.5 text-[#D6B77A]" />
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#D6B77A] uppercase">
              My Unspoken Words
            </span>
          </div>

          <h2 className="font-serif text-3xl font-medium leading-tight tracking-[0.04em] text-[#F4F1ED] sm:text-5xl">
            A LETTER I COULD NEVER SAY OUT LOUD.
          </h2>
          <p className="mt-4 font-editorial text-xl italic tracking-wide text-[#E4BDC8] sm:text-2xl">
            Some feelings are too deep for ordinary words.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* STAGE 1 — CINEMATIC MEMORY REVEAL */}
          {stage === 'prelude' && (
            <motion.div
              key="memory-prelude"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18, scale: 0.97 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex max-w-2xl flex-col items-center text-center"
            >
              {/* Uncropped Original Photograph in Glass Frame (No text over either face) */}
              <div className="relative w-full max-w-[440px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[2.4rem] bg-gradient-to-br from-[#D6B77A]/25 via-[#C58B9A]/18 to-transparent blur-2xl"
                />
                <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-white/20 bg-[#140D11]/60 p-2 shadow-[0_28px_80px_rgba(0,0,0,0.62)] backdrop-blur-xl">
                  <div className="relative h-full w-full overflow-hidden rounded-[1.55rem]">
                    <motion.img
                      src={MEMORY_PHOTO}
                      alt="A treasured shared memory photograph"
                      initial={{ scale: 1.05, opacity: 0.8 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover object-center"
                    />
                    {/* Delicate warm reflection edge only — zero text over faces */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[1.55rem] ring-1 ring-inset ring-white/15"
                    />
                  </div>
                </div>
              </div>

              {/* Sequential Memory Reveal Statements BELOW Photograph */}
              <div className="mt-10 flex min-h-[140px] flex-col items-center justify-center px-2">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`prelude-phrase-${preludeStep}`}
                    initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className={
                      preludeStep === 2
                        ? 'font-tech text-lg font-medium tracking-[0.26em] text-gold-shimmer uppercase sm:text-2xl'
                        : 'max-w-xl font-serif text-2xl font-normal leading-relaxed text-[#F4F1ED]/92 sm:text-3xl'
                    }
                  >
                    {PRELUDE_PHRASES[preludeStep]}
                  </motion.p>
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={handleEnterEnvelope}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="glass-button mt-8 inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 font-tech text-[11px] font-medium tracking-[0.24em] text-[#F4F1ED] uppercase"
                >
                  <MailOpen className="h-3.5 w-3.5 text-[#D6B77A]" />
                  <span>{preludeStep === 2 ? 'Open the Letter' : 'Continue to Letter'}</span>
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* STAGE 2 — TWO-COLUMN ENVELOPE + PHOTOGRAPH */}
          {stage === 'envelope' && (
            <motion.div
              key="envelope-stage"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -14 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left: Shared Memory Photo Frame */}
              <div className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
                <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-white/18 bg-[#1B0E15]/55 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.58)] backdrop-blur-xl">
                  <div className="relative h-full w-full overflow-hidden rounded-[1.55rem]">
                    <img
                      src={MEMORY_PHOTO}
                      alt="A treasured shared memory photograph"
                      className="h-full w-full object-cover object-center brightness-[0.94] transition-all duration-1000"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[1.55rem] ring-1 ring-inset ring-white/15"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Tactile Burgundy & Gold Wax-Sealed Envelope */}
              <div className="flex flex-col items-center lg:col-span-7">
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  aria-label="Open the letter envelope"
                  className="group relative w-full max-w-[470px] cursor-pointer focus:outline-none"
                  style={{ perspective: '1200px' }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-b from-[#D6B77A]/20 via-[#3B1827]/34 to-transparent blur-2xl"
                  />

                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#D6B77A]/40 bg-gradient-to-br from-[#2B121E] via-[#1C0D14] to-[#12090E] shadow-[0_28px_80px_rgba(0,0,0,0.68)]">
                    {/* Sliding Letter Sheet */}
                    <motion.div
                      aria-hidden="true"
                      animate={flapOpen ? { y: -62, opacity: 1 } : { y: 8, opacity: 0.88 }}
                      transition={{
                        duration: 0.8,
                        delay: flapOpen ? 0.25 : 0,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-x-6 bottom-4 top-5 flex flex-col items-center justify-center rounded-lg border border-[#D6B77A]/35 bg-gradient-to-b from-[#F4EFE7] to-[#E9DFCE] px-6 text-center shadow-lg"
                    >
                      <p className="font-handwritten text-2xl text-[#3B1827] sm:text-3xl">
                        For you, always...
                      </p>
                      <div className="mt-2 h-px w-16 bg-[#3B1827]/25" />
                    </motion.div>

                    {/* Envelope Front Triangles */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(155deg, #27111B 0%, #27111B 49.5%, transparent 50%), linear-gradient(205deg, #220F18 0%, #220F18 49.5%, transparent 50%)',
                        clipPath: 'polygon(0 0, 0 100%, 100% 100%, 100% 0, 50% 58%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, #180A11 0%, #24101A 65%, transparent 100%)',
                        clipPath: 'polygon(0 100%, 50% 52%, 100% 100%)',
                      }}
                    />

                    {/* Flap */}
                    <motion.div
                      aria-hidden="true"
                      animate={{ rotateX: flapOpen ? -175 : 0 }}
                      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        transformOrigin: 'top center',
                        transformStyle: 'preserve-3d',
                        clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
                      }}
                      className="absolute inset-0 bg-gradient-to-b from-[#3B1827] to-[#230E18]"
                    />

                    {/* Wax Seal */}
                    <motion.div
                      animate={flapOpen ? { scale: 0.6, opacity: 0 } : { scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35 }}
                      className="absolute left-1/2 top-[52%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6B77A]/65 bg-gradient-to-br from-[#6C2338] to-[#34101D] shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-108"
                    >
                      <Heart className="h-5 w-5 fill-[#D6B77A]/30 text-[#D6B77A]" />
                    </motion.div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 rounded-xl border border-[#D6B77A]/16"
                    />
                  </div>

                  <div className="mt-8 flex flex-col items-center gap-3">
                    <p className="font-handwritten text-2xl text-[#E8D5AE] sm:text-3xl">
                      &ldquo;A letter I could never say out loud.&rdquo;
                    </p>
                    <span className="glass-button inline-flex items-center gap-2.5 rounded-full px-7 py-3 font-tech text-[11px] font-medium tracking-[0.24em] text-[#F4F1ED] uppercase">
                      <MailOpen className="h-3.5 w-3.5 text-[#D6B77A]" />
                      <span>{flapOpen ? 'Opening...' : 'Open the Letter'}</span>
                    </span>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 3 — TWO-COLUMN FROSTED GLASS LETTER + LIVING PHOTOGRAPH */}
          {stage === 'letter' && (
            <motion.div
              key="letter-reader"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Column (Mobile Top) — Original Uncropped Memory Photograph */}
              <div className="mx-auto w-full max-w-[380px] lg:sticky lg:top-28 lg:col-span-5 lg:max-w-none">
                <div className="relative">
                  {/* Soft Dynamic Glow Behind Frame */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      opacity: !readAll && currentChapter.extraGoldParticles ? 0.95 : 0.45,
                    }}
                    transition={{ duration: 1.2 }}
                    className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-[#D6B77A]/28 via-[#C58B9A]/20 to-transparent blur-2xl"
                  />

                  <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-[#26101B]/45 p-2 shadow-[0_24px_75px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl">
                    <div className="relative aspect-square w-full overflow-hidden rounded-[1.55rem]">
                      <img
                        src={MEMORY_PHOTO}
                        alt="A treasured shared memory photograph"
                        className={`h-full w-full object-cover object-center transition-all duration-1000 ${
                          readAll ? 'brightness-[0.98]' : currentChapter.photoBrightness
                        }`}
                      />
                      {/* Gentle Moody Wash (Never obscures faces) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
                        style={{
                          background: readAll
                            ? 'linear-gradient(180deg, rgba(59,24,39,0.08) 0%, rgba(8,9,11,0.14) 100%)'
                            : currentChapter.photoOverlay,
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[1.55rem] ring-1 ring-inset ring-white/15"
                      />
                    </div>

                    {/* Subtle Caption BELOW Photo (Never over faces) */}
                    <div className="flex items-center justify-between px-3 pb-1.5 pt-3">
                      <span className="font-mono text-[9px] tracking-[0.22em] text-[#D6B77A]/85 uppercase">
                        Shared Memory
                      </span>
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#F4F1ED]/55 uppercase">
                        {readAll ? 'Full Letter' : currentChapter.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (Mobile Below) — Frosted Burgundy Glass Letter Panel */}
              <div className="lg:col-span-7">
                {/* Chapter Selector & Read All Toggle */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {!readAll &&
                      CHAPTERS.map((chap, idx) => (
                        <button
                          key={chap.id}
                          type="button"
                          onClick={() => {
                            audioEngine.playGlassTap();
                            setActiveIndex(idx);
                          }}
                          className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[9px] tracking-[0.18em] uppercase transition-all duration-300 ${
                            idx === activeIndex
                              ? 'border-[#D6B77A]/65 bg-[#D6B77A]/16 text-[#D6B77A]'
                              : idx < activeIndex
                                ? 'border-white/18 bg-white/[0.06] text-[#E4BDC8]/90 hover:border-[#D6B77A]/45'
                                : 'border-white/12 bg-black/20 text-[#F4F1ED]/48 hover:text-[#F4F1ED]/80'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playGlassTap();
                      setReadAll((prev) => !prev);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/18 bg-[#2B121E]/45 px-4 py-1.5 font-mono text-[9px] tracking-[0.2em] text-[#F4F1ED]/75 uppercase backdrop-blur-md transition hover:border-[#D6B77A]/55 hover:text-[#D6B77A]"
                  >
                    <ScrollText className="h-3 w-3" />
                    <span>{readAll ? 'Chapter View' : 'Read Full Letter'}</span>
                  </button>
                </div>

                {/* Translucent Burgundy Glass Surface (24px blur) */}
                {!readAll ? (
                  <div
                    className="relative overflow-hidden rounded-[2.2rem] border border-white/16 px-7 py-10 sm:px-11 sm:py-14"
                    style={{
                      background:
                        'linear-gradient(155deg, rgba(59,24,39,0.56) 0%, rgba(19,10,15,0.62) 55%, rgba(10,8,11,0.68) 100%)',
                      backdropFilter: 'blur(24px)',
                      WebkitBackdropFilter: 'blur(24px)',
                      boxShadow:
                        '0 28px 90px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2), inset 0 0 60px rgba(214,183,122,0.04)',
                    }}
                  >
                    {/* Fine Inner Top Reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentChapter.id}
                        initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -14, filter: 'blur(3px)' }}
                        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                        className="min-h-[340px]"
                      >
                        <p className="font-mono text-[10px] tracking-[0.26em] text-[#E4BDC8] uppercase">
                          {currentChapter.eyebrow}
                        </p>

                        {currentChapter.title && (
                          <h3 className="mt-3 font-serif text-2xl font-medium tracking-[0.03em] text-[#F4F1ED] sm:text-3xl">
                            {currentChapter.title}
                          </h3>
                        )}

                        <div className="my-6 h-px w-16 bg-gradient-to-r from-[#D6B77A]/75 to-transparent" />

                        <div className="space-y-6">
                          {currentChapter.paragraphs.map((p, pIdx) => (
                            <motion.p
                              key={pIdx}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.8,
                                delay: Math.min(pIdx * 0.14, 0.9),
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`whitespace-pre-line ${
                                p.handwritten
                                  ? 'font-handwritten text-3xl leading-[1.38] tracking-wide text-[#EDD3A0] sm:text-4xl'
                                  : p.subtle
                                    ? 'font-editorial text-xl italic leading-[1.82] text-[#F4F1ED]/80 sm:text-[1.38rem]'
                                    : 'font-editorial text-xl leading-[1.82] text-[#F4F1ED]/95 sm:text-[1.4rem]'
                              }`}
                            >
                              {p.text}
                            </motion.p>
                          ))}
                        </div>

                        {/* Handwritten Final Signature */}
                        {currentChapter.isFinal && (
                          <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.0, duration: 1.1 }}
                            className="mt-10 flex flex-col items-center border-t border-white/12 pt-9 text-center"
                          >
                            <div className="relative inline-block">
                              <motion.p
                                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                                transition={{
                                  delay: 1.15,
                                  duration: 2.0,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="font-handwritten text-5xl font-medium tracking-[0.06em] text-gold-shimmer sm:text-6xl"
                              >
                                NANNA. ❤️
                              </motion.p>
                              <motion.span
                                aria-hidden="true"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                  delay: 2.05,
                                  duration: 1.1,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="mt-2 block h-px w-full origin-left bg-gradient-to-r from-transparent via-[#D6B77A]/75 to-transparent"
                              />
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Prev / Next Controls */}
                    <div className="mt-11 flex items-center justify-between border-t border-white/10 pt-6">
                      <button
                        type="button"
                        onClick={goPrev}
                        disabled={activeIndex === 0}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-[#F4F1ED]/78 uppercase transition hover:border-[#D6B77A]/55 hover:text-[#D6B77A] disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>Previous</span>
                      </button>

                      {activeIndex < CHAPTERS.length - 1 ? (
                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D6B77A]/50 bg-[#D6B77A]/14 px-5 py-2 font-mono text-[10px] tracking-[0.2em] text-[#F2DCAB] uppercase transition hover:border-[#D6B77A] hover:bg-[#D6B77A]/22"
                        >
                          <span>Continue</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleShowFinalMemory}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D6B77A]/55 bg-[#D6B77A]/18 px-5 py-2 font-mono text-[10px] tracking-[0.2em] text-[#F4F1ED] uppercase transition hover:border-[#D6B77A] hover:bg-[#D6B77A]/26"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-[#D6B77A]" />
                          <span>Final Memory</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Full Continuous Reading Mode */
                  <div
                    className="space-y-14 rounded-[2.2rem] border border-white/16 px-7 py-11 sm:px-11 sm:py-14"
                    style={{
                      background:
                        'linear-gradient(155deg, rgba(59,24,39,0.56) 0%, rgba(19,10,15,0.62) 55%, rgba(10,8,11,0.68) 100%)',
                      backdropFilter: 'blur(24px)',
                      WebkitBackdropFilter: 'blur(24px)',
                      boxShadow:
                        '0 28px 90px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)',
                    }}
                  >
                    {CHAPTERS.map((chap) => (
                      <div key={chap.id}>
                        <p className="font-mono text-[10px] tracking-[0.26em] text-[#E4BDC8] uppercase">
                          {chap.eyebrow}
                        </p>
                        {chap.title && (
                          <h3 className="mt-2 font-serif text-2xl font-medium text-[#F4F1ED] sm:text-3xl">
                            {chap.title}
                          </h3>
                        )}
                        <div className="my-5 h-px w-16 bg-gradient-to-r from-[#D6B77A]/70 to-transparent" />
                        <div className="space-y-6">
                          {chap.paragraphs.map((p, idx) => (
                            <p
                              key={idx}
                              className={`whitespace-pre-line ${
                                p.handwritten
                                  ? 'font-handwritten text-3xl leading-[1.38] text-[#EDD3A0] sm:text-4xl'
                                  : p.subtle
                                    ? 'font-editorial text-xl italic leading-[1.82] text-[#F4F1ED]/80 sm:text-[1.38rem]'
                                    : 'font-editorial text-xl leading-[1.82] text-[#F4F1ED]/95 sm:text-[1.4rem]'
                              }`}
                            >
                              {p.text}
                            </p>
                          ))}
                        </div>
                        {chap.isFinal && (
                          <div className="mt-10 border-t border-white/12 pt-9 text-center">
                            <p className="font-handwritten text-5xl font-medium tracking-[0.06em] text-gold-shimmer sm:text-6xl">
                              NANNA. ❤️
                            </p>
                            <button
                              type="button"
                              onClick={handleShowFinalMemory}
                              className="glass-button mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 font-mono text-[10px] tracking-[0.22em] text-[#F4F1ED] uppercase"
                            >
                              <Sparkles className="h-3.5 w-3.5 text-[#D6B77A]" />
                              <span>Final Memory</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* STAGE 4 — FINAL GLASS-FRAMED SHARED MEMORY REVEAL */}
          {stage === 'memory-reveal' && (
            <motion.div
              key="final-memory-reveal"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex max-w-2xl flex-col items-center text-center"
            >
              {/* Large Uncropped Glass-Framed Shared Memory Photograph */}
              <div className="relative w-full max-w-[460px]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-[2.6rem] bg-gradient-to-tr from-[#D6B77A]/32 via-[#C58B9A]/24 to-transparent blur-3xl"
                />
                <div
                  className="relative overflow-hidden rounded-[2.2rem] border border-white/24 p-2.5 shadow-[0_32px_95px_rgba(0,0,0,0.62)]"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(24px)',
                    WebkitBackdropFilter: 'blur(24px)',
                  }}
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-[1.7rem]">
                    <motion.img
                      src={MEMORY_PHOTO}
                      alt="Our treasured shared memory"
                      initial={{ scale: 1.04 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 3.0, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[1.7rem] ring-1 ring-inset ring-white/20"
                    />
                  </div>
                </div>
              </div>

              {/* Emotional Closing Statements (Completely Clear of Photograph) */}
              <div className="mt-11 space-y-4">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.9 }}
                  className="font-serif text-2xl font-normal tracking-wide text-[#F4F1ED]/92 sm:text-3xl"
                >
                  Some moments become memories.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.95, duration: 0.9 }}
                  className="font-editorial text-2xl italic tracking-wide text-[#E4BDC8] sm:text-3xl"
                >
                  Some memories become part of who we are.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.65, duration: 1.0 }}
                  className="pt-5"
                >
                  <div className="mx-auto mb-6 h-px w-24 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
                  <p className="font-tech text-sm font-medium tracking-[0.26em] text-[#F4F1ED] uppercase sm:text-base">
                    THANK YOU FOR BEING PART OF MY LIFE.
                  </p>
                  <motion.p
                    initial={{ clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ clipPath: 'inset(0 0% 0 0)' }}
                    transition={{
                      delay: 2.15,
                      duration: 1.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="mt-5 font-handwritten text-5xl font-medium tracking-[0.06em] text-gold-shimmer sm:text-6xl"
                  >
                    NANNA. ❤️
                  </motion.p>
                </motion.div>
              </div>

              {/* Quiet Transition to Existing LEVEL 22 Finale */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.8, duration: 0.9 }}
                className="mt-12 flex flex-wrap items-center justify-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playGlassTap();
                    setStage('letter');
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-5 py-2.5 font-mono text-[10px] tracking-[0.2em] text-[#F4F1ED]/70 uppercase backdrop-blur-md transition hover:border-[#D6B77A]/50 hover:text-[#D6B77A]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Back to Letter</span>
                </button>
                <button
                  type="button"
                  onClick={scrollToFinale}
                  className="glass-button inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3 font-tech text-[11px] font-medium tracking-[0.24em] text-[#F4F1ED] uppercase"
                >
                  <span>Continue to Level 22 Finale</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#D6B77A]" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
