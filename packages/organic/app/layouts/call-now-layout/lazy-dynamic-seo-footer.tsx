'use client';

import LazySection from '@nrdy-marketing-engine/lazy/src/lazy-section';
import dynamic from 'next/dist/shared/lib/dynamic';

const DynamicSeoFooter = dynamic(() => import('@nrdy-marketing-engine/footer/src/seo-footer'));

const LazyDynamicSeoFooter = ({ userLoggedIn = false }) => {
  return (
    <LazySection>
      <DynamicSeoFooter userLoggedIn={userLoggedIn} />;
    </LazySection>
  );
};

export default LazyDynamicSeoFooter;
