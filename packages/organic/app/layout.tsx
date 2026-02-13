import { Poppins } from '@next/font/google';
import { Gtm } from '@nrdy-marketing-engine/gtm';
import CookieBanner from '@nrdy-marketing-engine/head/src/cookie-banner';
import { LaunchDarklyProvider } from '@nrdy-marketing-engine/launchdarkly';
import { Newrelic } from '@nrdy-marketing-engine/newrelic';
import '@nrdy-marketing-engine/theming/src/components/container/index.css';
import '@nrdy-marketing-engine/theming/styles/global.css';
import clsx from 'clsx';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import Script from 'next/script';
import Tracking from './components/tracking';
import ThemeRegistry from './emotion';
import getBrowserTimingHeader from './get-browser-timing-header';

const SegmentWriteKey = process.env.NEXT_PUBLIC_SEGMENT_NME_ID;

export const metadata: Metadata = {
  description: 'Varsity Tutors',
  title: 'Varsity Tutors',
};

const poppins = Poppins({
  display: 'swap',
  preload: false,
  style: ['normal'],
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '700'],
});

function SetVerticalHeightScript() {
  return (
    <Script id="setVerticalHeight">{`
  var fn = () => { document.documentElement.style.setProperty("--vh", window.innerHeight + 'px'); };
  window.addEventListener('resize', fn, { passive: true });
  fn();
`}</Script>
  );
}

function AddSegmentScript() {
  return (
    <Script id="segment-script">{`!function(){var i="analytics",analytics=window[i]=window[i]||[];if(!analytics.initialize)if(analytics.invoked)window.console&&console.error&&console.error("Segment snippet included twice.");else{analytics.invoked=!0;analytics.methods=["trackSubmit","trackClick","trackLink","trackForm","pageview","identify","reset","group","track","ready","alias","debug","page","screen","once","off","on","addSourceMiddleware","addIntegrationMiddleware","setAnonymousId","addDestinationMiddleware","register"];analytics.factory=function(e){return function(){if(window[i].initialized)return window[i][e].apply(window[i],arguments);var n=Array.prototype.slice.call(arguments);if(["track","screen","alias","group","page","identify"].indexOf(e)>-1){var c=document.querySelector("link[rel='canonical']");n.push({__t:"bpc",c:c&&c.getAttribute("href")||void 0,p:location.pathname,u:location.href,s:location.search,t:document.title,r:document.referrer})}n.unshift(e);analytics.push(n);return analytics}};for(var n=0;n<analytics.methods.length;n++){var key=analytics.methods[n];analytics[key]=analytics.factory(key)}analytics.load=function(key,n){var t=document.createElement("script");t.type="text/javascript";t.async=!0;t.setAttribute("data-global-segment-analytics-key",i);t.src="https://cdn.segment.com/analytics.js/v1/" + key + "/analytics.min.js";var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r);analytics._loadOptions=n};analytics._writeKey="${SegmentWriteKey}";;analytics.SNIPPET_VERSION="5.2.0";
  analytics.load("${SegmentWriteKey}");
  }}();`}</Script>
  );
}

function isAppleMobileDevice(userAgent) {
  if (!userAgent) return false;
  return (
    userAgent.toLowerCase().indexOf('ipad') > -1 ||
    userAgent.toLowerCase().indexOf('iphone') > -1 ||
    userAgent.toLowerCase().indexOf('ipod') > -1
  );
}

/**
 * The default App which should be default-exported in pages/_app.tsx for any NextJS server.
 *
 * ```
 * export { App as default } from '@nrdy-marketing-engine/server`;
 * ```
 */
export default async function RootLayout({
  bodyTag: BodyTag = 'body', // lets our test render a div instead of a body tag
  children,
  htmlTag: HtmlTag = 'html', // lets our test render a div instead of an html tag
}: {
  bodyTag?: keyof JSX.IntrinsicElements;
  children: React.ReactNode;
  htmlTag?: keyof JSX.IntrinsicElements;
}) {
  const browserTimingHeader = await getBrowserTimingHeader();

  const mobileHoverStyles =
    isAppleMobileDevice(headers().get('User-Agent')) &&
    `hover:[&_button]:transform-none hover:[&_button]:shadow-none`;

  return (
    <HtmlTag lang="en">
      <BodyTag
        className={clsx(
          poppins.variable,
          'font-sans flex flex-col min-h-screen',
          mobileHoverStyles
        )}
      >
        <ThemeRegistry options={{ key: 'mui' }}>
          <Gtm data={{ description: 'Tutoring' }} />
          <CookieBanner />
          <SetVerticalHeightScript />
          <Newrelic browserTimingHeader={browserTimingHeader} />
          <AddSegmentScript />
          <LaunchDarklyProvider>{children}</LaunchDarklyProvider>
          <Tracking />
        </ThemeRegistry>
      </BodyTag>
    </HtmlTag>
  );
}
