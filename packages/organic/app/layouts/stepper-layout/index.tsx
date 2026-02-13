import * as styles from './index.css';

import { CircularProgress } from '@mui/material';
import SimpleFooter from '@nrdy-marketing-engine/footer/src/simple-footer';
import { Suspense } from 'react';
import Stepper from './stepper';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Stepper />
      <main className={styles.main}>
        <div className={styles.centeredPaper}>
          <Suspense fallback={<CircularProgress sx={{ alignSelf: 'center' }} />}>
            {children}
          </Suspense>
        </div>
      </main>
      <SimpleFooter className={styles.footer} />
    </>
  );
}

export default Layout;
