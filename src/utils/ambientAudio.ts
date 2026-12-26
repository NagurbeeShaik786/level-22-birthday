// Original Web Audio API ambient soundscape & subtle UI sound effects.
// Zero external dependencies, zero copyrighted audio, starts only after user interaction.

class CinematicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = false;
  private volume = 0.42;
  private chordTimer: number | null = null;
  private activeOscs: OscillatorNode[] = [];
  private chordIndex = 0;

  // Warm cinematic minor-add9 chord progressions (frequencies in Hz)
  private readonly chords: number[][] = [
    [110.0, 164.81, 220.0, 246.94, 329.63], // Am9
    [87.31, 130.81, 174.61, 220.0, 261.63], // Fmaj7
    [98.0, 146.83, 196.0, 246.94, 293.66],  // G6
    [82.41, 123.47, 164.81, 196.0, 246.94], // Em7
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.35;
      this.ambientGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.5;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playPadChord(): void {
    const ctx = this.ctx;
    const dest = this.ambientGain;
    if (!ctx || !dest || !this.isPlaying) return;

    const now = ctx.currentTime;
    const duration = 8.5;
    const chord = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);
    filter.frequency.linearRampToValueAtTime(780, now + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(320, now + duration);
    filter.Q.value = 0.9;
    filter.connect(dest);

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.18, now + 2.6);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    chordGain.connect(filter);

    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      // Gentle analog warmth detune
      osc.detune.value = (i - 2) * 3.5;

      const oscGain = ctx.createGain();
      oscGain.gain.value = i === 0 ? 0.55 : 0.22;

      osc.connect(oscGain);
      oscGain.connect(chordGain);
      osc.start(now);
      osc.stop(now + duration + 0.2);
      this.activeOscs.push(osc);
      osc.onended = () => {
        this.activeOscs = this.activeOscs.filter((o) => o !== osc);
      };
    });

    // Subtle delicate shimmer bell note on top
    const bellFreq = chord[chord.length - 1] * 2;
    const bell = ctx.createOscillator();
    bell.type = 'sine';
    bell.frequency.value = bellFreq;
    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(0.0001, now + 0.8);
    bellGain.gain.linearRampToValueAtTime(0.045, now + 1.1);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.8);
    bell.connect(bellGain);
    bellGain.connect(dest);
    bell.start(now + 0.8);
    bell.stop(now + 5.0);
  }

  public start(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playPadChord();
    this.chordTimer = window.setInterval(() => {
      this.playPadChord();
    }, 6800);
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    const ctx = this.ctx;
    if (ctx) {
      const now = ctx.currentTime;
      this.activeOscs.forEach((osc) => {
        try {
          osc.stop(now + 0.6);
        } catch {
          // Oscillator may already have stopped
        }
      });
    }
    this.activeOscs = [];
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0, Math.min(1, next));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      volume: this.volume,
    };
  }

  public playShutter(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    // Mechanical double-click noise burst
    const bufferSize = Math.floor(ctx.sampleRate * 0.09);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const env = Math.exp(-i / (ctx.sampleRate * 0.012));
      const env2 = i > ctx.sampleRate * 0.04 ? Math.exp(-(i - ctx.sampleRate * 0.04) / (ctx.sampleRate * 0.01)) : 0;
      data[i] = (Math.random() * 2 - 1) * (env + env2 * 0.65);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1850;
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(now);
  }

  public playCorePowerUp(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 1.15);

    const harmonic = ctx.createOscillator();
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(220, now);
    harmonic.frequency.exponentialRampToValueAtTime(1320, now + 1.15);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.65);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

    osc.connect(gain);
    harmonic.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.6);
    harmonic.stop(now + 1.6);
  }

  public playGlassTap(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(740, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.13);
  }
}

export const audioEngine = new CinematicAudioEngine();
