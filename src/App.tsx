import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { PhotoProvider } from './context/PhotoContext';
import { FilmGrain } from './components/FilmGrain';
import { CustomCursorGlow } from './components/CustomCursorGlow';
import { GlobalBackground } from './components/GlobalBackground';
import { Navigation } from './components/Navigation';
import { OpeningScreen } from './components/OpeningScreen';
import { HeroSection } from './components/HeroSection';
import { JourneyTimeline } from './components/JourneyTimeline';
import { GamingUniverse } from './components/GamingUniverse';
import { IronManExperience } from './components/IronManExperience';
import { TechnologyShowcase } from './components/TechnologyShowcase';
import { PhotographyGallery } from './components/PhotographyGallery';
import { DreamGarage } from './components/DreamGarage';
import { BirthdayMessage } from './components/BirthdayMessage';
import { UnspokenWords } from './components/UnspokenWords';
import { FinalReveal } from './components/FinalReveal';
import { MusicController } from './components/MusicController';
import { audioEngine } from './utils/ambientAudio';

export function App(): React.JSX.Element {
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  // Lock body scroll while the full-screen opening experience is active
  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entered]);

  const handleEnterExperience = () => {
    audioEngine.start();
    setIsPlaying(true);
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleAudio = () => {
    const nowPlaying = audioEngine.toggle();
    setIsPlaying(nowPlaying);
  };

  const handleReplay = () => {
    audioEngine.playGlassTap();
    setEntered(false);
    setReplayKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <PhotoProvider>
        <div className="relative min-h-screen bg-transparent text-[#F4F1ED]">
          {/* Persistent Global Background Photograph Layer */}
          <GlobalBackground openingActive={!entered} />

          {/* Subtle Global Textures & Ambient Cursor */}
          <FilmGrain opacity={0.036} />
          <CustomCursorGlow />

          {/* Opening Full-Screen Film Overlay */}
          <AnimatePresence>
            {!entered && (
              <OpeningScreen
                key={`opening-${replayKey}`}
                onEnter={handleEnterExperience}
              />
            )}
          </AnimatePresence>

          {/* Main Experience */}
          <Navigation />
          <main className="relative z-10">
            <HeroSection />
            <JourneyTimeline />
            <GamingUniverse />
            <IronManExperience />
            <TechnologyShowcase />
            <PhotographyGallery />
            <DreamGarage />
            <BirthdayMessage />
            <UnspokenWords />
            <FinalReveal onReplay={handleReplay} />
          </main>

          {/* Floating Music Controller (Audio starts only after user click) */}
          {entered && (
            <MusicController
              isPlaying={isPlaying}
              onTogglePlay={handleToggleAudio}
            />
          )}
        </div>
      </PhotoProvider>
    </MotionConfig>
  );
}

export default App;
