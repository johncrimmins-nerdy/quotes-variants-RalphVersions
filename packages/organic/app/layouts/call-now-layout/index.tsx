import SeoFooter from '@nrdy-marketing-engine/footer/src/seo-footer';
import CallNowBanner from '../../components/call-now-banner';
import Main from '../../components/main';
import OrganicHeader from '../../components/organic-header';
import UserContextFetch from '../../helpers/user-context-fetch';
/**
 * Sets up a page with SEO navbar links, call now banner, and large SEO footer.
 */

export default function CallNowLayout({ children }: { children?: React.ReactNode }) {
  const userLoggedIn = new UserContextFetch().isLoggedIn;
  return (
    <>
      {/* @ts-ignore-next-line: Async Server Component */}
      <OrganicHeader />
      {/* @ts-ignore-next-line: Async Server Component */}
      <CallNowBanner />
      <Main>{children}</Main>
      <SeoFooter userLoggedIn={userLoggedIn} />
    </>
  );
}
