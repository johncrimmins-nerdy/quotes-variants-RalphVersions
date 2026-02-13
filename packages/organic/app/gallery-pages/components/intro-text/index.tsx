import * as sharedStyles from '../../shared.css';
import * as styles from './index.css';

import GetStartedButton from '@nrdy-marketing-engine/call-now-banner/src/get-started-button';
import clsx from 'clsx';
import MceContent from '../mce-content';

export interface IntroTextProps {
  children: React.ReactNode;
  subject?: string;
  subjectData?: React.ReactNode;
}

export default function IntroText({ children, subject, subjectData }) {
  return (
    <div className={clsx(styles.textContentBox, 'container-xl')}>
      <h2 className={sharedStyles.styledHeading}>Private {subject} Tutoring</h2>
      <div className="prose max-w-none mb-4">
        <p>
          Our interview process, stringent qualifications, and background screening ensure that only
          the best {subject} tutors work with Varsity Tutors. To assure a successful experience,
          you&apos;re paired with one of these qualified tutors by an expert director - and we stand
          behind that match with our money-back guarantee.
        </p>
        <p>
          Receive personally tailored {subject} lessons from exceptional tutors in a one-on-one
          setting. We help you connect with the best tutor for your particular needs while offering
          flexible scheduling to fit your busy life.
        </p>
      </div>
      {subjectData && (
        <h2 className={sharedStyles.styledHeading} id="tutor_gallery__faq-title">
          {subject} Tutoring FAQ
        </h2>
      )}
      <MceContent content={subjectData} />
      <div className={styles.getStartedBox}>
        <GetStartedButton />
      </div>
      <h2 className={sharedStyles.styledHeading}>
        Your Personalized Tutoring Program and Instructor
      </h2>
      {children}
    </div>
  );
}
