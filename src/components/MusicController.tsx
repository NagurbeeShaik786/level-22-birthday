import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { audioEngine } from '../utils/ambientAudio';

interface MusicControllerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export const MusicController: React.FC<MusicControllerProps> = ({
  isPlaying,
  onTogglePlay,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.42);

  const handleMuteToggle = () => {
    const next = !muted;
    setMuted(next);
    audioEngine.setMuted(next);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val > 0 && muted) {
      setMuted(false);
      audioEngine.setMuted(false);
    }
    audioEngine.setVolume(val);
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div
        className={`glass-dark flex items-center gap-2.5 rounded-full px-3.5 py-2 transition-all duration-500 ${
          isPlaying && !muted
            ? 'border-[#D6B77A]/35 shadow-[0_12px_36px_rgba(0,0,0,0.5),0_0_22px_rgba(214,183,122,0.12)]'
            : ''
        }`}
      >
        {/* Visualizer Bars */}
        <div
          className="flex h-4 items-end gap-[2.5px] px-0.5"
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`w-[2px] rounded-full bg-[#D6B77A] transition-all duration-300 ${
                isPlaying && !muted ? 'eq-bar' : 'h-1 opacity-40'
              }`}
              style={{
                height: isPlaying && !muted ? '14px' : '4px',
                animationDelay: `${idx * 0.19}s`,
                animationDuration: `${0.85 + idx * 0.14}s`,
              }}
            />
          ))}
        </div>

        {/* Play / Pause */}
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause ambient soundtrack' : 'Play ambient soundtrack'}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F4F1ED] transition hover:border-[#D6B77A]/60 hover:text-[#D6B77A]"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
        </button>

        {/* Expandable Volume & Mute */}
        <div
          className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ${
            expanded ? 'max-w-[140px] opacity-100' : 'max-w-0 opacity-0 sm:max-w-[140px] sm:opacity-100'
          }`}
        >
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={muted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Soundtrack volume"
            className="h-1 w-16 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#D6B77A]"
          />
          <button
            type="button"
            onClick={handleMuteToggle}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#F4F1ED]/75 transition hover:text-[#D6B77A]"
          >
            {muted || volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <span className="hidden pr-1 font-mono text-[10px] tracking-[0.18em] text-[#F4F1ED]/55 uppercase md:inline">
          {isPlaying ? (muted ? 'MUTED' : 'AMBIENT') : 'SCORE'}
        </span>
      </div>
    </div>
  );
};
