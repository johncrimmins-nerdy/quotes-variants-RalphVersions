import AppsBar from '@nrdy-marketing-engine/apps-bar/src/apps-bar';
import { ReactNode } from 'react';
import SeoLayout from '../layouts/seo-layout';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <SeoLayout>
      {children}
      <AppsBar />
    </SeoLayout>
  );
}
