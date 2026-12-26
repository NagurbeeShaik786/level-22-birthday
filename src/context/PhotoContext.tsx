import React, { createContext, useContext, useEffect, useState } from 'react';

interface PhotoContextValue {
  heroPhoto: string | null;
  isLoadingHero: boolean;
  setCustomHeroPhoto: (url: string | null) => void;
  milestonePhotos: Record<string, string>;
  setMilestonePhoto: (year: string, url: string) => void;
}

const PhotoContext = createContext<PhotoContextValue | undefined>(undefined);

const CANDIDATE_HERO_PATHS = [
  '/photos/brother-hero.jpg',
  '/photos/brother-hero.jpeg',
  '/photos/brother-hero.png',
  '/photos/brother-hero.webp',
];

export const PhotoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [heroPhoto, setHeroPhoto] = useState<string | null>(null);
  const [isLoadingHero, setIsLoadingHero] = useState(true);
  const [milestonePhotos, setMilestonePhotos] = useState<Record<string, string>>({});

  // Gracefully probe if the sender placed brother's real photo in public/photos/
  useEffect(() => {
    let active = true;

    const probePhotos = async () => {
      for (const path of CANDIDATE_HERO_PATHS) {
        try {
          const res = await fetch(path, { method: 'HEAD' });
          const contentType = res.headers.get('content-type') || '';
          if (res.ok && contentType.startsWith('image/')) {
            if (active) {
              setHeroPhoto(path);
              setIsLoadingHero(false);
            }
            return;
          }
        } catch {
          // Continue checking next candidate
        }
      }
      if (active) {
        setIsLoadingHero(false);
      }
    };

    void probePhotos();
    return () => {
      active = false;
    };
  }, []);

  const setCustomHeroPhoto = (url: string | null) => {
    setHeroPhoto((prev) => {
      if (prev && prev.startsWith('blob:')) {
        URL.revokeObjectURL(prev);
      }
      return url;
    });
  };

  const setMilestonePhoto = (year: string, url: string) => {
    setMilestonePhotos((prev) => {
      const old = prev[year];
      if (old && old.startsWith('blob:')) {
        URL.revokeObjectURL(old);
      }
      return { ...prev, [year]: url };
    });
  };

  return (
    <PhotoContext.Provider
      value={{
        heroPhoto,
        isLoadingHero,
        setCustomHeroPhoto,
        milestonePhotos,
        setMilestonePhoto,
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
};

export function usePhotos(): PhotoContextValue {
  const ctx = useContext(PhotoContext);
  if (!ctx) {
    throw new Error('usePhotos must be used within PhotoProvider');
  }
  return ctx;
}
