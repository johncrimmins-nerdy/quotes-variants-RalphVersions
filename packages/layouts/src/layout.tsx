// disable auto-story
import { Lazy } from '@nrdy-marketing-engine/lazy';
import Navbar from '@nrdy-marketing-engine/navbar/src/navbar';
import NerdyHead from '@nrdy-marketing-engine/nerdy-head/src/nerdy-head';
import Theme from '@nrdy-marketing-engine/theming/src/theme';
import { useFixedNavbar } from '@nrdy-marketing-engine/use-fixed-navbar';
import clsx from 'clsx';
import Script from 'next/script';
import type { LayoutProps } from '../@types/schema';
import HeaderHeightObserver from './header-height-observer';

export function SetVerticalHeightScript() {
  const script = `
    var fn = () => { document.documentElement.style.setProperty("--vh", window.innerHeight + 'px'); };
    window.addEventListener('resize', fn, { passive: true });
    fn();
  `;

  return (
    <Script id="setVerticalHeight" strategy="afterInteractive">
      {script}
    </Script>
  );
}

interface HeaderNavbarProps {
  isFixed: boolean;
  lazy?: boolean;
}

function HeaderNavbar({ lazy, isFixed }: HeaderNavbarProps) {
  return (
    <>
      <header className={clsx('w-full', isFixed && 'sticky top-0 z-50')}>
        {lazy ? (
          <Lazy on="hover">
            <Navbar />
          </Lazy>
        ) : (
          <Navbar />
        )}
      </header>
      <HeaderHeightObserver />
    </>
  );
}

/**
 * Represents a container component that sets up a regular page layout for a document.
 */
const Layout = ({
  children,
  hideFooter,
  hideNavbar,
  metadata,
  path,
  renderFooter: Footer,
  theme,
  lazy,
}: LayoutProps) => {
  const isFixed = useFixedNavbar();

  return (
    <>
      <NerdyHead metadata={metadata} />
      <SetVerticalHeightScript />
      <Theme className="flex flex-col min-h-screen" theme={theme}>
        {!hideNavbar && <HeaderNavbar isFixed={isFixed} lazy={lazy} />}

        {children}

        {!hideFooter && Footer && <Footer />}
      </Theme>
      <div id="drawer" />
    </>
  );
};

export default Layout;
