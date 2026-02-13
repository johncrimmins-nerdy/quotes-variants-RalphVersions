import SimpleFooter from '@nrdy-marketing-engine/footer/src/simple-footer';
import HeaderHeightObserver from '@nrdy-marketing-engine/layouts/src/header-height-observer';
import CallNowNavbar from '@nrdy-marketing-engine/navbar/src/call-now-navbar';
import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';

import Main from '../../components/main';
import fetchPageData from '../../ppc-pages/helpers/fetch-page-data';
import getPhoneNumber from '../../ppc-pages/helpers/get-phone-number';
import * as styles from './index.css';

async function PpcLayout({ children }: { children: React.ReactNode }) {
  const { localeData, ppcPageNmeData } = await fetchPageData();
  const nspData = new NspDataWrapper(ppcPageNmeData);

  const phoneNumber = getPhoneNumber({ localeData, nspData });
  return (
    <>
      <header className={styles.header}>
        <CallNowNavbar phoneNumber={phoneNumber} />
      </header>

      <HeaderHeightObserver />

      <Main className={styles.main}>{children}</Main>

      <SimpleFooter className={styles.footer} />
    </>
  );
}

export default PpcLayout;
