import CallNowFooterBanner from '@nrdy-marketing-engine/call-now-footer-banner/src/call-now-footer-banner';
import SimpleFooter from '@nrdy-marketing-engine/footer/src/simple-footer';
import { MetaPixelLoader } from '@nrdy-marketing-engine/tracking/src/MetaPixelLoader';
import Main from '../components/main';
import OrganicHeader from '../components/organic-header';

const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* @ts-ignore-next-line: Async Server Component */}
      <OrganicHeader />
      <Main>{children}</Main>
      <CallNowFooterBanner />
      <SimpleFooter />
      {metaPixelId && <MetaPixelLoader pixelId={metaPixelId} />}
    </>
  );
}
