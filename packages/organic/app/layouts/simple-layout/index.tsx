import SimpleFooter from '@nrdy-marketing-engine/footer/src/simple-footer';
import Main from '../../components/main';
import OrganicHeader from '../../components/organic-header';

/**
 * Sets up a layout for a page with regular navbar and simple footer without SEO links.
 *
 *     // layout.tsx
 *     export { default } from '@nrdy-marketing-engine/organic/app/layouts/simple-layout';
 */
function SimpleLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* @ts-ignore-next-line: Async Server Component */}
      <OrganicHeader />
      <Main>{children}</Main>
      <SimpleFooter />
    </>
  );
}

export default SimpleLayout;
