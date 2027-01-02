import { useCallback, useEffect, useRef, useState } from "react";

const MUSIC_SRC = "/music/nepali-marriage-theme.mp3";

export function useAmbientMusic() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const ensureAudio = useCallback((): HTMLAudioElement | null => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;
    return audio;
  }, []);

  const toggle = useCallback(() => {
    const audio = ensureAudio();
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.currentTime = 0;
      void audio.play().catch(() => {
        // Autoplay can be rejected outside a user gesture; keep the requested state.
      });
      setPlaying(true);
    }
  }, [ensureAudio, playing]);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  return { playing, toggle };
}
