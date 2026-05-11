'use client';
import { useState } from 'react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { EDHero } from '@/components/education/EDHero';
import { EDMandate } from '@/components/education/EDMandate';
import { EDPractice } from '@/components/education/EDPractice';
import { EDProgrammesIntro, ProgrammeI, ProgrammeII, ProgrammeIII, ProgrammeIV } from '@/components/education/EDProgrammes';
import { BriefingSection, BriefingModal } from '@/components/Briefing';

export default function EducationPage() {
  const [briefingOpen, setBriefingOpen] = useState(false);
  const openBriefing = () => setBriefingOpen(true);
  const goProgrammes = () => document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Nav route="education" onBriefing={openBriefing} />
      <main>
        <EDHero onBriefing={openBriefing} onProgrammes={goProgrammes} />
        <EDMandate />
        <EDPractice />
        <EDProgrammesIntro />
        <ProgrammeI onBriefing={openBriefing} />
        <ProgrammeII onBriefing={openBriefing} />
        <ProgrammeIII onBriefing={openBriefing} />
        <ProgrammeIV onBriefing={openBriefing} />
        <BriefingSection
          defaultDivision="Education"
          headline="Request a / Private Counselling."
          dek="One of our senior education mentors will respond within 48 hours with the relevant programme brief and a calendar of in-person counselling sessions."
        />
      </main>
      <Footer owner="Ascendance Education" onBriefing={openBriefing} />
      <BriefingModal open={briefingOpen} onClose={() => setBriefingOpen(false)} defaultDivision="Education" />
    </>
  );
}
