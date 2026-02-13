import SeoFooterWrapper from '@nrdy-marketing-engine/footer/src/seo-footer-wrapper';
import Main from '../../components/main';
import OrganicHeader from '../../components/organic-header';
import UserContextFetch from '../../helpers/user-context-fetch';

/**
 * Sets up a layout for a page with SEO navbar and large footer with links.
 *
 *     // layout.tsx
 *     export { default } from '@nrdy-marketing-engine/organic/app/layouts/seo-layout';
 */
function SeoLayout({ children }: { children: React.ReactNode }) {
  const userLoggedIn = new UserContextFetch().isLoggedIn;
  return (
    <>
      {/* @ts-ignore-next-line: Async Server Component */}
      <OrganicHeader />
      <Main>{children}</Main>
      {/* @ts-ignore-next-line: Async Server Component */}
      <SeoFooterWrapper userLoggedIn={userLoggedIn} />
    </>
  );
}

export default SeoLayout;
