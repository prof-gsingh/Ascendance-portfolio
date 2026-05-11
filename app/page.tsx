'use client';
import { useState } from 'react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { HomeHero } from '@/components/home/HomeHero';
import { HomeMandate } from '@/components/home/HomeMandate';
import { HomeDivisions } from '@/components/home/HomeDivisions';
import { HomePractice } from '@/components/home/HomePractice';
import { HomeJurisdictions } from '@/components/home/HomeJurisdictions';
import { HomeStatStrip } from '@/components/home/HomeStatStrip';
import { HomeFounder } from '@/components/home/HomeFounder';
import { BriefingSection, BriefingModal } from '@/components/Briefing';

export default function HomePage() {
  const [briefingOpen, setBriefingOpen] = useState(false);
  const openBriefing = () => setBriefingOpen(true);
  const goDivisions = () => document.getElementById('divisions')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Nav route="home" onBriefing={openBriefing} />
      <main>
        <HomeHero onBriefing={openBriefing} onDivisions={goDivisions} />
        <HomeMandate />
        <HomeDivisions />
        <HomePractice />
        <HomeJurisdictions />
        <HomeStatStrip />
        {/* <HomeFounder /> */}
        <BriefingSection />
      </main>
      <Footer owner="Ascendance Group" onBriefing={openBriefing} />
      <BriefingModal open={briefingOpen} onClose={() => setBriefingOpen(false)} />
    </>
  );
}
