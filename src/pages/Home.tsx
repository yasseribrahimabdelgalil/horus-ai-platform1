import { Hero } from '../components/home/Hero';
import { AudienceCards } from '../components/home/AudienceCards';
import { TrustStats } from '../components/home/TrustStats';
import { FeaturesSection } from '../components/home/FeaturesSection';
import { CTASection } from '../components/home/CTASection';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <main>
      <Hero onNavigate={onNavigate} />
      <AudienceCards onNavigate={onNavigate} />
      <TrustStats />
      <FeaturesSection />
      <CTASection onNavigate={onNavigate} />
    </main>
  );
}
