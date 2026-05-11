'use client';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { WCHero } from '@/components/wealth/WCHero';
import { WCMethod } from '@/components/wealth/WCMethod';
import { WCPractice } from '@/components/wealth/WCPractice';
import { WCDiagnostic } from '@/components/wealth/WCDiagnostic';
import { WCStandard } from '@/components/wealth/WCStandard';
import { WCPhotographicInterlude } from '@/components/wealth/WCPhotographicInterlude';
import { WCCounsel } from '@/components/wealth/WCCounsel';
import { WCOutlook } from '@/components/wealth/WCOutlook';
import { WCConsultation } from '@/components/wealth/WCConsultation';

export default function WealthPage() {
  const scrollToConsultation = () =>
    document.getElementById('wc-consultation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Nav route="wealth" onBriefing={scrollToConsultation} />
      <main>
        <WCHero onConsult={scrollToConsultation} />
        <WCMethod />
        <WCPractice />
        <WCDiagnostic />
        <WCStandard />
        <WCPhotographicInterlude />
        <WCCounsel />
        <WCOutlook />
        <WCConsultation />
      </main>
      <Footer owner="Ascendance Wealth Clinic" onBriefing={scrollToConsultation} />
    </>
  );
}
