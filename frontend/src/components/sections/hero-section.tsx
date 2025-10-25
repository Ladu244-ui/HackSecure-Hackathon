'use client';

import React from 'react';
import Link from 'next/link';

type HeroSectionProps = {
  primaryColor?: string;
  textColor?: string;
  accentColor?: string;
  videoSrc: string;
};

const HeroSection = ({
  primaryColor = '#000000',
  textColor = '#FFFFFF',
  accentColor = '#EF4444',
  videoSrc,
}: HeroSectionProps) => {
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center font-mono">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={videoSrc}
      />

      {/* Overlay for readability */}
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[900px] text-center px-4">
        <h1
          className="font-extrabold tracking-tight leading-[1.1] text-[40px] md:text-[56px] lg:text-[72px] mb-4"
          style={{ color: accentColor, fontFamily: '"Fira Code", "Source Code Pro", monospace' }}
        >
          Guardrail Sentinel
        </h1>
        <h4
          className="text-lg md:text-xl lg:text-2xl mb-8 font-normal"
          style={{ color: textColor }}
        >
          AI That Protects, Tests, and Secures Other AI/LLM Systems
        </h4>

        <Link href="/getstarted">
          <button
            className="rounded-[72px] px-8 py-4 text-lg font-medium transition-all hover:brightness-90"
            style={{ backgroundColor: accentColor, color: primaryColor }}
          >
            Get Started
          </button>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
