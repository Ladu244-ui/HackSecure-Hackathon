'use client';

import React from 'react';
import Navigation from "@/components/sections/navigation";
import HeroSection from "@/components/sections/hero-section";
import CentralizedProtection from "@/components/sections/centralized-protection";
import PurposeBuilt from "@/components/sections/purpose-built";
import FinalCtaSection from "@/components/sections/final-cta";

const PRIMARY_COLOR = '#e02f2fff'; // Red accent
const BACKGROUND_COLOR = '#000000'; // Black background
const TEXT_COLOR = '#FFFFFF'; // White text

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: BACKGROUND_COLOR, color: TEXT_COLOR }}>
      <Navigation primaryColor={PRIMARY_COLOR} />

      <HeroSection
        videoSrc="/video_hero.mp4"
        primaryColor={BACKGROUND_COLOR}
        accentColor={PRIMARY_COLOR}
        textColor={TEXT_COLOR}
      />

      <CentralizedProtection
        primaryColor={BACKGROUND_COLOR}
        accentColor={PRIMARY_COLOR}
        textColor={TEXT_COLOR}
      />
      <PurposeBuilt
        primaryColor={BACKGROUND_COLOR}
        accentColor={PRIMARY_COLOR}
        textColor={TEXT_COLOR}
      />
      <FinalCtaSection
        primaryColor={BACKGROUND_COLOR}
        accentColor={PRIMARY_COLOR}
        textColor={TEXT_COLOR}
      />
    </div>
  );
}
