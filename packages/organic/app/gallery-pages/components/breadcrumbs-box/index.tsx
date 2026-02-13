import { Breadcrumbs } from '@nrdy-marketing-engine/breadcrumbs';

import * as styles from './index.css';

function BreadcrumbsBox({
  breadCrumbItems,
}: {
  breadCrumbItems: { label: string; url: string }[];
}) {
  return (
    <div className={styles.breadcrumbsBox}>
      <Breadcrumbs breadCrumbItems={breadCrumbItems} />
    </div>
  );
}

export default BreadcrumbsBox;
