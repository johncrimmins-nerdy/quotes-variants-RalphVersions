import * as sharedStyles from '../../shared.css';
import * as styles from './index.css';

import Pagination from '@nrdy-marketing-engine/pagination/src/pagination';
import { extractPathProps } from '@nrdy-marketing-engine/routing/src/extract-path-props';
import TutorCard from '@nrdy-marketing-engine/tutor-card/src/index';
import clsx from 'clsx';
import noTutors from '../../helpers/no-tutors';

export default function Gallery({
  currentPage,
  totalPages,
  tutorGallery,
  url,
}: {
  currentPage: number;
  totalPages: number;
  tutorGallery?: any;
  url: string;
}) {
  const tutorsPresent = !noTutors(tutorGallery);
  const { intlPrefix } = extractPathProps(url);

  if (tutorsPresent)
    return (
      <div className={sharedStyles.graySection} id="tutor-gallery__section">
        <div
          className={clsx(styles.topHeadingBox, 'container-xl mb-6')}
          id="tutor-gallery__container"
        >
          <h2 className={sharedStyles.styledHeading} id="tutor-gallery__container">
            Top {tutorGallery?.subject_display_name} Tutors
          </h2>
        </div>
        <div className={clsx(styles.gallery, 'container-xl mb-6')}>
          {tutorGallery?.tutors.map((tutor, index) => (
            <TutorCard
              bio={tutor.profile_statement}
              currentSubject={tutorGallery?.subject_display_name}
              education={tutor.degrees}
              intlPrefix={intlPrefix}
              key={index}
              location={tutorGallery?.name_with_state}
              name={tutor.preferred_first_name}
              relatedSubjects={tutor.subjects_url_parts}
              subjectsLength={tutor.subjects_length}
              testScores={tutor.visible_scores}
              tutorBioLink={`${intlPrefix}/tutors/${tutor.id}`}
              tutorImage={tutor.image_url}
            />
          ))}
          <Pagination
            currentPage={currentPage}
            pageParam="page"
            totalPages={totalPages}
            url={url}
          />
        </div>
      </div>
    );
}
