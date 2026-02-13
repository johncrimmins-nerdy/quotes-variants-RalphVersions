import * as styles from './call-now-navbar.css';

import { CallNowBanner } from '@nrdy-marketing-engine/call-now-banner';
import Logo from './logo';

function CallNowNavbar({ phoneNumber }: { phoneNumber?: string }) {
  return (
    <>
      <CallNowBanner getStartedText="" phoneNumber={phoneNumber} sticky={false}>
        <Logo svgClassName={styles.svgContainerStyle} />
      </CallNowBanner>
    </>
  );
}

export default CallNowNavbar;
