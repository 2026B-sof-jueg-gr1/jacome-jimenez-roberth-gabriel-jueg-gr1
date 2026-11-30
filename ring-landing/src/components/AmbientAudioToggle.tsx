import { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '../content';

/**
 * Optional ambient audio toggle (off by default, no autoplay).
 * Uses `SITE_CONTENT.nav.audioSrc` as a placeholder track and falls back to a
 * subtle Web Audio atmospheric drone if the placeholder file is not yet present.
 */
export function AmbientAudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  const stopDrone = () => {
    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.15);
    }
  };

  const startDrone = () => {
    const AudioCtx = window.AudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      oscA.type = 'sine';
      oscA.frequency.value = 55;
      oscB.type = 'triangle';
      oscB.frequency.value = 82.4;

      filter.type = 'lowpass';
      filter.frequency.value = 180;

      gain.gain.value = 0;

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      oscA.start();
      oscB.start();

      ctxRef.current = ctx;
      gainRef.current = gain;
    }

    if (ctxRef.current.state === 'suspended') {
      void ctxRef.current.resume();
    }
    if (gainRef.current) {
      gainRef.current.gain.setTargetAtTime(0.035, ctxRef.current.currentTime, 0.25);
    }
  };

  const toggleAudio = async () => {
    if (isPlaying) {
      audioRef.current?.pause();
      stopDrone();
      setIsPlaying(false);
      return;
    }

    try {
      if (audioRef.current) {
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      }
    } catch {
      // Placeholder audio file not present yet; fall back to subtle Web Audio drone
    }

    startDrone();
    setIsPlaying(true);
  };

  const label = isPlaying
    ? SITE_CONTENT.nav.audioOnLabel
    : SITE_CONTENT.nav.audioOffLabel;

  return (
    <>
      {/* Placeholder ambient audio track (replace with final asset) */}
      <audio ref={audioRef} src={SITE_CONTENT.nav.audioSrc} loop preload="none" />

      <button
        type="button"
        onClick={toggleAudio}
        aria-pressed={isPlaying}
        aria-label={label}
        title={label}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border transition-colors duration-200 hover:border-[var(--act-accent)]"
        style={{
          borderColor: isPlaying ? 'var(--act-accent)' : 'var(--act-border)',
          backgroundColor: 'var(--act-surface)',
          color: isPlaying ? 'var(--act-accent)' : 'var(--act-text-muted)',
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          {isPlaying ? (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
            </>
          ) : (
            <path d="M21 9l-6 6M15 9l6 6" />
          )}
        </svg>
      </button>
    </>
  );
}
