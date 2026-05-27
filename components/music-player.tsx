'use client';

import React, { useState, useRef, useEffect } from 'react';
import { FiMusic, FiX } from 'react-icons/fi';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Show player after a delay
    const timer = setTimeout(() => {
      setShowPlayer(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.warn('[MUSIC] Could not play audio:', err);
      });
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <>
      {/* Background music audio element */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        {/* Gymnopédie No.1 by Erik Satie - Public domain */}
        <source
          src="https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e0/Gymnopedie_No._1.ogg/Gymnopedie_No._1.ogg.mp3"
          type="audio/mpeg"
        />
        Your browser does not support the audio element.
      </audio>

      {/* Music toggle button */}
      {showPlayer && (
        <button
          onClick={togglePlay}
          className="fixed bottom-6 right-6 z-50 p-2 group transition-all duration-300 hover:scale-110"
          aria-label={isPlaying ? 'Mute music' : 'Play music'}
          title={isPlaying ? 'Playing soft piano' : 'Play soft piano'}
        >
          <div className="relative">
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-sepia rounded-full opacity-0 group-hover:opacity-20 blur-lg transition-opacity" />

            {/* Icon container */}
            <div className="relative">
              {isPlaying ? (
                <div className="flex items-center gap-2">
                  <FiMusic
                    size={20}
                    className="text-sepia opacity-45 group-hover:opacity-85 transition-opacity"
                    strokeWidth={1.2}
                  />
                  {/* Subtle animation for playing state */}
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-0.5 h-2 bg-sepia opacity-45 rounded-full"
                        style={{
                          animation: `pulse 0.8s ease-in-out infinite`,
                          animationDelay: `${i * 0.1}s`
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <FiMusic
                  size={20}
                  className="text-sepia opacity-45 group-hover:opacity-85 transition-opacity"
                  strokeWidth={1.2}
                />
              )}
            </div>
          </div>
        </button>
      )}

      {/* Pulse animation for playing indicator */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.45;
            transform: scaleY(1);
          }
          50% {
            opacity: 0.85;
            transform: scaleY(1.5);
          }
        }
      `}</style>
    </>
  );
}
