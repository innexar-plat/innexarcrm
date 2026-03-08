import { LandingFeatures } from '~/pages/landing/components/LandingFeatures';
import { LandingFooter } from '~/pages/landing/components/LandingFooter';
import { LandingHero } from '~/pages/landing/components/LandingHero';
import { LandingPricing } from '~/pages/landing/components/LandingPricing';

export const LandingPage = () => {
  return (
    <>
      <LandingHero />
      <LandingFeatures />
      <LandingPricing />
      <LandingFooter />
    </>
  );
};
