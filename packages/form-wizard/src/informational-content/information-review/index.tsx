import * as sharedStyles from '../index.css';
import * as styles from './index.css';

import Content from '@nrdy-marketing-engine/components/src/content';
import QuotationMarkImg from './quotation-mark.svg?svgr';

interface InformationReviewProps {
  author: string;
  content: string;
}

function InformationReview(informationReviewProps: InformationReviewProps) {
  return (
    <>
      <QuotationMarkImg
        alt="quotation mark"
        className={styles.quotationMarkImage}
        height={42}
        width={27}
      />
      <Content className={sharedStyles.mainContent}>{informationReviewProps.content}</Content>
      <Content className={sharedStyles.smallText}>— {informationReviewProps.author}</Content>
    </>
  );
}

export default InformationReview;
