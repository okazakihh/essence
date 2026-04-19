import { lazy, Suspense } from 'react';

const HeroSection    = lazy(() => import('../components/sections/HeroSection'));
const WhatSection    = lazy(() => import('../components/sections/WhatSection'));
const WhySection     = lazy(() => import('../components/sections/WhySection'));
const ProductsSection = lazy(() => import('../components/sections/ProductsSection'));
const B2BSection     = lazy(() => import('../components/sections/B2BSection'));
const ImpactSection  = lazy(() => import('../components/sections/ImpactSection'));
const CtaSection     = lazy(() => import('../components/sections/CtaSection'));

const SectionFallback = () => <div style={{ minHeight: '400px' }} />;

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<SectionFallback />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <WhatSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <WhySection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ProductsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <B2BSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ImpactSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <CtaSection />
      </Suspense>
    </>
  );
}