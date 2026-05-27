'use client';

import React, { useState } from 'react';

interface EnvelopeProps {
  onOpen: () => void;
}

export function Envelope({ onOpen }: EnvelopeProps) {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => {
      onOpen();
    }, 300);
  };

  return (
    <div
      className={`cursor-pointer transition-all duration-500 ${
        isClicked ? 'scale-95 opacity-75' : 'hover:scale-105'
      }`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Open the letter"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
    >
      <svg
        viewBox="0 0 420 290"
        className="w-full max-w-sm mx-auto drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Paper texture filter */}
          <filter id="paper-filter" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="4"
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" in="noise" result="grey" />
            <feBlend
              in="SourceGraphic"
              in2="grey"
              mode="multiply"
              result="blend"
            />
            <feComponentTransfer in="blend">
              <feFuncA type="linear" slope="1" />
            </feComponentTransfer>
          </filter>

          {/* Wax seal texture */}
          <filter id="wax-filter">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.04"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Aged sepia gradient for envelope */}
          <linearGradient id="env-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8d8b8" />
            <stop offset="50%" stopColor="#dcc89a" />
            <stop offset="100%" stopColor="#c8aa78" />
          </linearGradient>

          {/* Crease lines gradient */}
          <linearGradient id="crease-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.12)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
        </defs>

        {/* Envelope body */}
        <rect
          x="2"
          y="2"
          width="416"
          height="286"
          rx="2"
          ry="2"
          fill="url(#env-grad)"
          filter="url(#paper-filter)"
          stroke="#a08050"
          strokeWidth="1"
        />

        {/* Envelope flap (top triangle) */}
        <path
          id="env-flap"
          d="M 2 2 L 210 145 L 418 2 Z"
          fill="#d4c090"
          stroke="#a08050"
          strokeWidth="0.8"
        />

        {/* Subtle diagonal creases */}
        <line
          x1="2"
          y1="288"
          x2="210"
          y2="145"
          stroke="rgba(100,70,30,0.2)"
          strokeWidth="0.8"
        />
        <line
          x1="418"
          y1="288"
          x2="210"
          y2="145"
          stroke="rgba(100,70,30,0.2)"
          strokeWidth="0.8"
        />
        <line
          x1="2"
          y1="2"
          x2="210"
          y2="145"
          stroke="rgba(100,70,30,0.15)"
          strokeWidth="0.6"
        />
        <line
          x1="418"
          y1="2"
          x2="210"
          y2="145"
          stroke="rgba(100,70,30,0.15)"
          strokeWidth="0.6"
        />

        {/* Postmark — upper left */}
        <g transform="translate(32, 22)" opacity="0.35">
          <circle
            cx="28"
            cy="28"
            r="26"
            fill="none"
            stroke="#8a6030"
            strokeWidth="1.2"
            strokeDasharray="2,1.5"
          />
          <circle
            cx="28"
            cy="28"
            r="19"
            fill="none"
            stroke="#8a6030"
            strokeWidth="0.7"
          />
          <text
            x="28"
            y="24"
            textAnchor="middle"
            fontFamily="Special Elite, monospace"
            fontSize="5.5"
            fill="#8a6030"
            letterSpacing="0.5"
          >
            DELIVERED
          </text>
          <text
            x="28"
            y="33"
            textAnchor="middle"
            fontFamily="Special Elite, monospace"
            fontSize="5"
            fill="#8a6030"
            letterSpacing="0.3"
          >
            OCT 13
          </text>
          <text
            x="28"
            y="41"
            textAnchor="middle"
            fontFamily="Special Elite, monospace"
            fontSize="4.5"
            fill="#8a6030"
            letterSpacing="0.2"
          >
            EVERY YEAR
          </text>
        </g>

        {/* Address area */}
        <g transform="translate(130, 180)" opacity="0.6">
          <text
            x="0"
            y="0"
            fontFamily="Courier Prime, monospace"
            fontSize="11"
            fill="#4a3520"
            letterSpacing="0.5"
          >
            For my Love,
          </text>
          <text
            x="0"
            y="18"
            fontFamily="Courier Prime, monospace"
            fontSize="9"
            fill="#6a5030"
            letterSpacing="0.3"
          >
            wherever time finds you.
          </text>
        </g>

        {/* WAX SEAL GROUP */}
        <g id="wax-seal-group" transform="translate(175, 88)">
          {/* Outer seal ring */}
          <circle
            cx="35"
            cy="35"
            r="34"
            fill="#4a0d0d"
            filter="url(#wax-filter)"
            opacity="0.5"
          />
          <circle cx="35" cy="35" r="33" fill="#7a1515" filter="url(#wax-filter)" />
          <circle cx="35" cy="35" r="29" fill="#9b1e1e" />

          {/* Crack lines */}
          <g id="seal-cracks" opacity={isClicked ? 1 : 0} style={{ transition: 'opacity 0.3s' }}>
            <line
              x1="35"
              y1="6"
              x2="52"
              y2="58"
              stroke="#4a0d0d"
              strokeWidth="1.2"
            />
            <line x1="8" y1="22" x2="62" y2="48" stroke="#4a0d0d" strokeWidth="0.8" />
            <line
              x1="12"
              y1="55"
              x2="55"
              y2="18"
              stroke="#4a0d0d"
              strokeWidth="0.7"
            />
          </g>

          {/* Monogram M */}
          <text
            x="35"
            y="41"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, serif"
            fontSize="28"
            fontStyle="italic"
            fontWeight="300"
            fill="rgba(255,220,180,0.85)"
            letterSpacing="0"
          >
            M
          </text>

          {/* Instruction text */}
          <text
            x="35"
            y="62"
            textAnchor="middle"
            fontFamily="Special Elite, monospace"
            fontSize="4.5"
            fill="rgba(255,200,150,0.6)"
            letterSpacing="0.5"
          >
            BREAK SEAL TO READ
          </text>
        </g>
      </svg>
    </div>
  );
}
