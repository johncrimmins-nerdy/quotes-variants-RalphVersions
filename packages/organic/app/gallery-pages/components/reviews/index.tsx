import * as sharedStyles from '../../shared.css';
import * as styles from './index.css';

import type { SessionReviewData } from '../../helpers/fetch-page-data/fetch-session-reviews';

import GalleryReviewCard from '@nrdy-marketing-engine/gallery-review-card/src/index';

export interface ReviewsProps {
  className?: string;
  sessionReviews: SessionReviewData[];
  subject: string;
}

export default function Reviews({ sessionReviews, subject }) {
  if (!sessionReviews?.length) return null;

  return (
    <div className={styles.sessionReviews}>
      <div className="container-xl">
        <h2 className={sharedStyles.styledHeading}>Recent {subject} Tutoring Session Notes</h2>
        <div className={styles.grid}>
          {sessionReviews.slice(0, 6).map((review, index) => (
            <GalleryReviewCard
              cardString={review.session_review}
              key={index}
              name={review.tutor_first_name}
              reviewerImage={review.tutor_image_url}
              reviewerImageAlt={review.tutor_first_name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
