import * as styles from './index.css';

import { Enrollment } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/enrollment';
import clsx from 'clsx';
import formatDateTime from 'date-fns/format';
import Image from 'next/image';

const getEnrollmentImage = (enrollment: Enrollment) => {
  const product = enrollment.content?.images?.product;
  return product?.responsive_paths?.['1x'] || product?.path;
};

const getEnrollmentStartDate = (enrollment: Enrollment) => {
  if (!enrollment.schedule_summary?.next_class_date) return null;
  return formatDateTime(new Date(enrollment.schedule_summary.next_class_date), 'PPP');
};

const getEnrollmentStartTime = (enrollment: Enrollment) => {
  if (!enrollment.schedule_summary?.next_class_date) return null;
  return formatDateTime(new Date(enrollment.schedule_summary.next_class_date), 'p');
};

function EnrollmentItem({ enrollment }: { enrollment: Enrollment }) {
  const image = getEnrollmentImage(enrollment);
  const startDate = getEnrollmentStartDate(enrollment);
  const startTime = getEnrollmentStartTime(enrollment);

  return (
    <div className={clsx(styles.wrapper, image && styles.wrapperWithImage)}>
      {image && (
        <Image
          alt={enrollment.name}
          className={styles.image}
          height={80}
          src={image}
          unoptimized
          width={80}
        />
      )}
      <h2 className={styles.heading}>{enrollment.name}</h2>
      <div>{enrollment.grade_range}</div>
      {startDate && (
        <div className={styles.date}>
          {startDate}
          <br />
          {startTime}
        </div>
      )}
    </div>
  );
}

export default EnrollmentItem;
