import { useCallback, useRef, useState } from "react";

const CHIME_NOTES = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];

type AudioCtor = new () => AudioContext;

function getAudioContextCtor(): AudioCtor | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { AudioContext?: AudioCtor; webkitAudioContext?: AudioCtor };
  return w.AudioContext ?? w.webkitAudioContext;
}

export function useAmbientChime() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const ensureAudio = useCallback((): AudioContext | null => {
    if (audioRef.current) return audioRef.current;
    const Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    const ctx = new Ctor();
    audioRef.current = ctx;
    return ctx;
  }, []);

  const playChime = useCallback(() => {
    const ctx = audioRef.current;
    if (!ctx) return;
    const freq = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 3.5);
  }, []);

  const toggle = useCallback(() => {
    const ctx = ensureAudio();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }
    if (playing) {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setPlaying(false);
    } else {
      playChime();
      timerRef.current = window.setInterval(playChime, 2400);
      setPlaying(true);
    }
  }, [ensureAudio, playChime, playing]);

  return { playing, toggle };
}
