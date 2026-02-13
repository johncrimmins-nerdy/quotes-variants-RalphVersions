'use client';

import PhoneIcon from '@mui/icons-material/Phone';
import { PhoneNumber } from '@nrdy-marketing-engine/phone-number';
import { withIntlCode } from '@nrdy-marketing-engine/phone-number/src/format-phone-number';
import * as sharedStyles from '../../shared.css';
import * as styles from './index.css';

import clsx from 'clsx';

export default function BottomCta({
  centered,
  children,
  className,
  phoneNumber = '8888880446',
  showIcon,
  subject,
}: {
  centered?: boolean;
  children?: React.ReactNode;
  className?: string;
  phoneNumber?: string;
  showIcon?: boolean;
  subject?: string;
}) {
  return (
    <div className={clsx(styles.bottomTextBox, 'container-xl', className)}>
      {children}
      <a className={centered && styles.centered} href={`tel:${withIntlCode(phoneNumber)}`}>
        <h2 className={clsx(sharedStyles.styledHeading, 'mt-4')}>
          Call us today to connect with a top {subject ? subject + ' ' : ''}tutor:
        </h2>

        <div className={sharedStyles.styledHeading}>
          {showIcon && <PhoneIcon className={styles.styledPhoneIcon} />}
          <PhoneNumber phoneNumber={phoneNumber} />
        </div>
      </a>
    </div>
  );
}
