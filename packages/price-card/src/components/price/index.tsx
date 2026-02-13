import * as styles from './index.css';

import Typography from '@blueshift-ui/theme/src/components/typography';
import clsx from 'clsx';

function Price({
  price,
  period,
  discount,
  priceBeforeDiscount,
}: {
  discount?: string;
  period: string;
  price: string;
  priceBeforeDiscount?: string;
}) {
  return (
    <div className={styles.container}>
      <div className={styles.recurrenceContainer}>
        <Typography fontSize={32} marginRight="1px" variant="h3">
          {price}
        </Typography>
        <Typography marginLeft="1px" variant="body1">
          /{period}
        </Typography>
      </div>
      {discount && priceBeforeDiscount && (
        <div className={styles.offContainer}>
          <Typography className={clsx(styles.off, styles.strike)} variant="h3">
            {priceBeforeDiscount}
          </Typography>
          <Typography className={styles.off} variant="h3">
            {' '}
            &nbsp;{discount} off
          </Typography>
        </div>
      )}
    </div>
  );
}

export default Price;
