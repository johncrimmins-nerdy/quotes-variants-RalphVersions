import Script from 'next/script';
import NewrelicSetup from './newrelic-setup';

interface NewrelicProps {
  browserTimingHeader: string;
}

/**
 * Component for rendering newrelic browser timing header
 **/
function Newrelic({ browserTimingHeader }: NewrelicProps) {
  return browserTimingHeader ? (
    <>
      <Script
        dangerouslySetInnerHTML={{ __html: browserTimingHeader }}
        id="browser-timing-header"
      />
      <NewrelicSetup />
    </>
  ) : null;
}

export default Newrelic;
