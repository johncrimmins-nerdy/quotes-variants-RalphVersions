import SeoFooterWrapper from '@nrdy-marketing-engine/footer/src/seo-footer-wrapper';
import CallNowBanner from '../../components/call-now-banner';
import Main from '../../components/main';
import OrganicHeader from '../../components/organic-header';
import UserContextFetch from '../../helpers/user-context-fetch';

export default function GalleryPageLayout({ children }: { children?: React.ReactNode }) {
  const userLoggedIn = new UserContextFetch().isLoggedIn;
  return (
    <>
      {/* @ts-ignore-next-line: Async Server Component */}
      <OrganicHeader />
      {/* @ts-ignore-next-line: Async Server Component */}
      <CallNowBanner />
      <Main>{children}</Main>
      {/* @ts-ignore-next-line: Async Server Component */}
      <SeoFooterWrapper userLoggedIn={userLoggedIn} />
    </>
  );
}
