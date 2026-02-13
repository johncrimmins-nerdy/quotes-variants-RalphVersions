import * as styles from './index.css';

import { ReactNode } from 'react';
import GreenTick from '../../assets/green-tick.svg?svgr';

export default function GreenAlert({ children }: { children: ReactNode }) {
  return (
    <div className={styles.greenAlert}>
      <GreenTick />
      {children}
    </div>
  );
}
