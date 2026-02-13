'use client';

import Script from 'next/script';
import { TrustPilotContainerProps, TrustPilotVariant } from '../@types/schema';
import useTrustPilotContainerState from './use-trust-pilot-container-state';

const TRUSTPILOT_BOOTSTRAP_WIDGET =
  'https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js';
const TRUSTPILOT_VT_URL = 'https://www.trustpilot.com/review/varsitytutors.com';

/**
 * trust pilot a tag setup + script insertion so the
 * trustpilot iframe can be inserted properly
 */
function TrustPilot({
  theme: propsTheme,
  variant = TrustPilotVariant.Summary,
}: TrustPilotContainerProps) {
  const { wrapperProps, ref, theme } = useTrustPilotContainerState({ variant });

  return (
    <>
      <div
        className="trustpilot-widget mx-6"
        data-businessunit-id="57d996440000ff000594b641"
        data-locale="en-US"
        data-stars="4,5"
        data-theme={propsTheme || theme}
        ref={ref}
        {...wrapperProps}
      >
        <a
          className="text-center text-transparent"
          href={TRUSTPILOT_VT_URL}
          rel="noopener noreferrer"
          target="_blank"
        >
          Trustpilot
        </a>
      </div>

      <Script src={TRUSTPILOT_BOOTSTRAP_WIDGET} strategy="afterInteractive" />
    </>
  );
}

export default TrustPilot;
