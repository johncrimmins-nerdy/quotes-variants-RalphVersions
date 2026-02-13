import * as styles from './index.css';

import { Button } from '@nrdy-marketing-engine/button';
import { Lead } from '@nrdy-marketing-engine/cart/@types/me';
import Image from 'next/image';
import { Collateral, MembershipPlan } from '../../types';

export function getDefaultCollateral(
  collateral: Collateral,
  quotes: MembershipPlan[],
  lead: Lead
): Collateral {
  const link =
    quotes?.length && quotes[0]?.collateralUrl ? quotes[0].collateralUrl : collateral?.link;
  const url = collateral?.cover?.url;
  // If theres a subject, and only one subject we should show it, otherwise show default
  const subject =
    lead?.students?.length && lead?.students[0]?.subjects?.length === 1
      ? lead.students[0].subjects[0]?.display_name
      : null;
  return {
    cover: { url },
    link,
    subject: subject ? `Explore ${subject} Tutoring` : collateral.subject,
  };
}

const MembershipPlanCollateral = ({
  collateral,
  lead,
  quotes,
}: {
  collateral: Collateral;
  lead: Lead;
  quotes: MembershipPlan[];
}) => {
  const { cover, link, subject } = getDefaultCollateral(collateral, quotes, lead);
  return (
    <div className={styles.wrapper}>
      <div className="container-xl relative">
        <div className={styles.collateral}>
          <div
            className="bg-indigo-300 absolute"
            style={{
              clipPath:
                "path('M8.21648 110.126C42.5985 39.7615 159.933 143.408 194.641 62.3646C300.273 -184.281 518.297 394.882 118.45 244.725C68.4903 225.963 -26.1656 180.491 8.21648 110.126Z')",
              height: 270,
              width: 350,
            }}
          />
          <a href={link} target="_blank">
            <Image
              alt={subject}
              className={styles.coverImage}
              decoding="async"
              height={0} // next/image requires height but we don't want to set it
              loading="lazy"
              src={cover.url}
              unoptimized
              width={200}
            />
            <Button variant="secondary">{subject}</Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MembershipPlanCollateral;
