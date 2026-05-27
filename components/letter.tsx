'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BIRTHDAY_MONTH,
  BIRTHDAY_DAY,
  getLetterContent,
  isBirthday,
  daysUntilBirthday,
  getAge
} from '@/lib/letter-data';
import { MusicPlayer } from './music-player';
import { Envelope } from './envelope';

export interface LetterProps {
  enableMusic?: boolean;
  autoPlay?: boolean;
}

export function Letter({ enableMusic = true, autoPlay = false }: LetterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dateInfo, setDateInfo] = useState({
    isBirthday: false,
    daysUntil: 0,
    age: 0
  });

  const letterRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);

  // Initialize date info
  useEffect(() => {
    const now = new Date();
    setDateInfo({
      isBirthday: isBirthday(now),
      daysUntil: daysUntilBirthday(now),
      age: getAge()
    });
  }, []);

  // Get letter content based on current year
  const letterContent = getLetterContent();

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    // Create dust particles effect
    createDustParticles();
  };

  const handleCloseLetter = () => {
    setIsOpen(false);
  };

  const createDustParticles = () => {
    if (typeof window === 'undefined') return;

    for (let i = 0; i < 25; i++) {
      const dust = document.createElement('div');
      dust.className = 'dust';
      dust.style.setProperty('--dx', `${(Math.random() - 0.5) * 400}px`);
      dust.style.setProperty('--dy', `${Math.random() * 300 - 150}px`);
      dust.style.left = Math.random() * 100 + '%';
      dust.style.top = Math.random() * 100 + '%';
      dust.style.animationDuration = (Math.random() * 2 + 2) + 's';

      document.body.appendChild(dust);

      setTimeout(() => dust.remove(), 4000);
    }
  };

  return (
    <>
      <div className="min-h-screen w-full bg-room relative flex items-center justify-center overflow-hidden">
        {/* Dark room background with wood texture */}
        <div className="absolute inset-0 bg-gradient-radial from-room-mid to-room opacity-100 -z-10" />

        {/* Envelope view */}
        <div
          className={`flex flex-col items-center gap-7 transition-all duration-800 ${
            isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          ref={envelopeRef}
        >
          <Envelope onOpen={handleOpenEnvelope} />

          <span className="font-special text-xs tracking-widest text-ink-ghost opacity-70 animate-breathe uppercase">
            Break the seal to read
          </span>
        </div>

        {/* Letter view */}
        <div
          className={`fixed inset-0 z-20 flex items-start justify-center pt-10 pb-15 px-4 overflow-y-auto transition-opacity duration-1000 ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          ref={letterRef}
        >
          <div className="relative w-full max-w-2xl bg-paper shadow-2xl">
            {/* Letter background texture */}
            <div className="absolute inset-0 bg-gradient-paper opacity-20 pointer-events-none" />

            {/* Close button */}
            <button
              onClick={handleCloseLetter}
              className="absolute top-5 left-5 text-xs tracking-widest uppercase text-ink-ghost opacity-50 hover:opacity-90 transition-opacity font-special"
              aria-label="Fold letter"
            >
              fold ←
            </button>

            {/* Letter content */}
            <div className="relative z-10 px-12 py-16 md:px-20 md:py-20">
              {/* Dedication */}
              <div className="absolute top-5 right-14 text-sm italic font-light text-ink-ghost tracking-wider opacity-0 animate-fade-in" style={{ animationDelay: '1.6s' }}>
                For my Love.
              </div>

              {/* Salutation */}
              <p className="font-serif text-lg text-ink-faint mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '1.2s' }}>
                My love,
              </p>

              {/* Birthday or countdown block */}
              {dateInfo.isBirthday ? (
                <div className="mb-9 opacity-0 animate-fade-in" style={{ animationDelay: '1.5s' }}>
                  <p className="font-serif text-3xl md:text-4xl font-normal text-ink mb-5">
                    Happy Birthday, Madelyn.
                  </p>
                  <p className="font-serif italic font-light text-lg text-ink-faint leading-relaxed whitespace-pre-line">
                    {letterContent.poetic}
                  </p>
                </div>
              ) : (
                <div className="mb-9 opacity-0 animate-fade-in" style={{ animationDelay: '1.5s' }}>
                  <p className="font-serif italic font-light text-xl text-ink-faint leading-relaxed mb-7">
                    Not yet, love.<br />
                    Return on October 13.<br />
                    I will be here.
                  </p>
                  <p className="font-special text-xs tracking-widest text-ink-ghost">
                    {dateInfo.daysUntil} DAYS UNTIL YOUR BIRTHDAY
                  </p>
                </div>
              )}

              {/* Letter body */}
              <div className="mt-7 opacity-0 animate-fade-in" style={{ animationDelay: '2s' }}>
                {letterContent.bodies.map((paragraph, idx) => (
                  <p key={idx} className="font-serif font-normal text-lg text-ink-faint leading-relaxed mb-6">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Closing */}
              <div className="mt-11 opacity-0 animate-fade-in" style={{ animationDelay: '2.4s' }}>
                <p className="font-serif italic font-light text-base text-ink-faint leading-relaxed">
                  Always,<br />
                  yours — VEM
                </p>
              </div>

              {/* Ghost line */}
              <p className="mt-13 pt-6 border-t border-sepia border-opacity-20 font-mono text-xs text-ink-ghost opacity-55 tracking-widest italic">
                Some things are written once&nbsp;&nbsp;and mean it forever.
              </p>
            </div>
          </div>
        </div>

        {/* Music player */}
        {enableMusic && <MusicPlayer />}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=Special+Elite&display=swap');

        :root {
          --ink: #1a1009;
          --ink-faint: #3a2a1a;
          --ink-ghost: #7a6a55;
          --sepia: #c4a97a;
          --sepia-dark: #8a6a40;
          --paper: #f0e8d5;
          --paper-aged: #e0d0b0;
          --paper-edge: #c8b088;
          --wax: #8b1a1a;
          --wax-shadow: #4a0d0d;
          --room: #0d0b08;
          --room-mid: #1a1510;
        }

        body {
          background-color: var(--room);
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E"),
            repeating-linear-gradient(
              180deg,
              transparent,
              transparent 18px,
              rgba(255,220,140,0.018) 18px,
              rgba(255,220,140,0.018) 20px
            ),
            radial-gradient(ellipse at 50% 50%, var(--room-mid) 0%, var(--room) 75%);
        }

        body::after {
          content: '';
          position: fixed;
          inset: 0;
          background: radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.65) 100%);
          pointer-events: none;
          z-index: 0;
        }

        .dust {
          position: fixed;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: rgba(196,169,122,0.6);
          pointer-events: none;
          z-index: 30;
          animation: drift linear forwards;
        }

        @keyframes drift {
          0% {
            opacity: 0.8;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(var(--dx), var(--dy)) scale(0.3);
          }
        }

        @keyframes breathe {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.85; }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-breathe {
          animation: breathe 3s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease forwards;
        }

        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        .font-mono {
          font-family: 'Courier Prime', monospace;
        }

        .font-special {
          font-family: 'Special Elite', monospace;
        }

        .bg-room {
          background-color: var(--room);
        }

        .bg-paper {
          background-color: var(--paper);
        }

        .text-ink {
          color: var(--ink);
        }

        .text-ink-faint {
          color: var(--ink-faint);
        }

        .text-ink-ghost {
          color: var(--ink-ghost);
        }

        .bg-gradient-radial {
          background: radial-gradient(var(--tw-gradient-stops));
        }

        .from-room-mid {
          --tw-gradient-from: var(--room-mid);
          --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(26, 21, 16, 0));
        }

        .to-room {
          --tw-gradient-to: var(--room);
        }

        .bg-gradient-paper {
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23p)' opacity='0.12'/%3E%3C/svg%3E"),
            radial-gradient(ellipse at 50% 0%, var(--paper) 60%, var(--paper-edge) 100%),
            linear-gradient(175deg, var(--paper) 0%, var(--paper-aged) 100%);
        }

        .shadow-2xl {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
        }

        .border-sepia {
          border-color: var(--sepia);
        }

        .opacity-55 {
          opacity: 0.55;
        }
      `}</style>
    </>
  );
}
