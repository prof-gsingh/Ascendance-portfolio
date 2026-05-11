'use client';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { REHero } from '@/components/real-estate/REHero';
import { REAbout } from '@/components/real-estate/REAbout';
import { REParallaxDivider } from '@/components/real-estate/REParallaxDivider';
import { REPortfolio } from '@/components/real-estate/REPortfolio';
import { REPerformanceMatrix } from '@/components/real-estate/REPerformanceMatrix';
import { REServices } from '@/components/real-estate/REServices';
import { REReel } from '@/components/real-estate/REReel';
import { REBlueprintViewer } from '@/components/real-estate/REBlueprintViewer';
import { RETownshipMap } from '@/components/real-estate/RETownshipMap';
import { REBriefingForm } from '@/components/real-estate/REBriefingForm';

export default function RealEstatePage() {
  const scrollToBriefing = () =>
    document.getElementById('re-briefing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Nav route="real-estate" onBriefing={scrollToBriefing} />
      <main>
        <REHero />
        <REAbout />
        <REParallaxDivider label="ASCENDANCE REAL ESTATE · XII CITIES · V JURISDICTIONS" index={1} />
        <REPortfolio />
        <REParallaxDivider label="ENGAGEMENT MATRIX · VIII VOLUMES" index={2} />
        <REPerformanceMatrix />
        <REParallaxDivider label="THE PRACTICE · VIII PRACTICES" index={3} />
        <REServices />
        <REReel />
        <REBlueprintViewer />
        <RETownshipMap />
        <REBriefingForm />
      </main>
      <Footer owner="Ascendance Real Estate" onBriefing={scrollToBriefing} />
    </>
  );
}
