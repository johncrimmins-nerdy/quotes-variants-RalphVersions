import * as styles from './index.css';

import HeaderHeightObserver from '@nrdy-marketing-engine/layouts/src/header-height-observer';
import Navbar from '@nrdy-marketing-engine/navbar/src/navbar';
import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import transformNspNavigation from '@nrdy-marketing-engine/nsp/src/transform-nsp-navigation';
import { UserProvider } from '@nrdy-marketing-engine/server/src/user/context';
import UserContextFetch from '../../helpers/user-context-fetch';
import nmePageFetch from '../../nme-page-fetch';

async function OrganicHeader() {
  const userContext = await new UserContextFetch().userContext;
  const nspData = await nmePageFetch();
  const navigation = new NspDataWrapper(nspData).navigation;

  return (
    <>
      <header className={styles.header}>
        <UserProvider userContext={userContext}>
          <Navbar navigation={transformNspNavigation(navigation)} />
        </UserProvider>
      </header>

      <HeaderHeightObserver />
    </>
  );
}

export default OrganicHeader;
