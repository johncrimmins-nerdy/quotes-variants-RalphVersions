import type { Metadata } from 'next';

import HotmathTitle from '@nrdy-marketing-engine/hotmath/src/hotmath-title';
import AsyncLinkContainers from '../components/async-link-containers';
import AsyncIndexPage from './components/async-index-page';
import HotmathCtaBanner from './components/hotmath-cta-banner';

const getIcon = (name: string) => {
  const assetsHost = process.env.NEXT_PUBLIC_ASSETS_DOMAIN?.match(/^(https?:\/\/[^/]+)/)?.[1] ?? '';
  return `${assetsHost}/vt-ecom/images/basics/favicons/varsity-tutors/${name}`;
};

export const metadata: Metadata = {
  description:
    'Math homework help. Hotmath explains math textbook homework problems with step-by-step math answers for algebra, geometry, and calculus. Online tutoring available for math help.',
  icons: {
    apple: getIcon('apple-touch-icon.png'),
    icon: [getIcon('favicon.ico'), getIcon('favicon.png')],
  },
  title: 'Math Homework Help - Answers to Math Problems - Hotmath',
};

export default function HotmathIndexPage() {
  return (
    <>
      <HotmathCtaBanner />
      <HotmathTitle />
      {/* @ts-ignore-next-line: Async Server Component */}
      <AsyncIndexPage />
      {/* @ts-ignore-next-line: Async Server Component */}
      <AsyncLinkContainers />
    </>
  );
}
