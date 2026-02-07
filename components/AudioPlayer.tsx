"use client";

import { useEffect, useRef } from "react";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audioUrl = "https://cdn.pixabay.com/audio/2024/02/14/audio_b9bc3934cc.mp3";
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    audio.loop = true;

    const playAudio = () => {
        if (audio.paused) {
            audio.play().catch(e => {
                // Autoplay blocked
            });
        }
    };

    // Try to play immediately if allowed
    playAudio();

    // Unlock audio on interaction
    const handleInteraction = () => {
        playAudio();
        // Remove listeners once playing? Maybe not, just keep trying.
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    window.addEventListener('keydown', handleInteraction);

    return () => {
        audio.pause();
        window.removeEventListener('click', handleInteraction);
        window.removeEventListener('touchstart', handleInteraction);
        window.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  return null; // Invisible player
}
