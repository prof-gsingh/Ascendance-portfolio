'use client';
import { useState } from 'react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { EVHero } from '@/components/events/EVHero';
import { EVDiscipline } from '@/components/events/EVDiscipline';
import { EVOccasions } from '@/components/events/EVOccasions';
import { EVMethod } from '@/components/events/EVMethod';
import { EVPortfolio } from '@/components/events/EVPortfolio';
import { EVStandard } from '@/components/events/EVStandard';
import { EVPhotographicInterlude } from '@/components/events/EVPhotographicInterlude';
import { EVConsultation } from '@/components/events/EVConsultation';

export default function EventsPage() {
  const scrollToCommission = () =>
    document.getElementById('ev-commission')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const scrollToOccasions = () =>
    document.getElementById('occasions')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Nav route="events" onBriefing={scrollToCommission} />
      <main>
        <EVHero onCommission={scrollToCommission} onOccasions={scrollToOccasions} />
        <EVDiscipline />
        <EVOccasions />
        <EVMethod />
        <EVPortfolio />
        <EVPhotographicInterlude />
        <EVStandard />
        <EVConsultation />
      </main>
      <Footer owner="Ascendance Events" onBriefing={scrollToCommission} />
    </>
  );
}
