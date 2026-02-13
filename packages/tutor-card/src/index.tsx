import * as styles from './index.css';

import Avatar from '@nrdy-marketing-engine/avatar/src/index';
import dynamic from 'next/dynamic';
import { Fragment } from 'react';
import GetStartedButton from './get-started-button';

const ReactMarkdown = dynamic<any>(() => import('react-markdown'));

function filterRelatedSubjects(subjects, currentSubject): RelatedSubject[] {
  return subjects?.filter(
    (subject) => subject.link_text !== currentSubject && subject.link_text !== 'Other'
  );
}

interface TestScore {
  score: string;
  test_name: string;
}

interface RelatedSubject {
  link_text: string;
  path: string;
}

interface TutorCardProps {
  bio: string;
  bottomButtonTarget?: string;
  currentSubject?: string;
  education: string[];
  getStartedText?: string;
  intlPrefix?: string;
  location?: string;
  name: string;
  relatedSubjects?: RelatedSubject[];
  subjectsLength?: number;
  testScores?: TestScore[];
  tutorBioLink: string;
  tutorImage?: string;
}

const Divider = () => <div className={styles.divider} />;

function TutorCard({
  bio,
  bottomButtonTarget,
  currentSubject,
  education,
  getStartedText = 'Get Started',
  intlPrefix = '',
  location,
  name,
  relatedSubjects,
  subjectsLength,
  testScores,
  tutorBioLink,
  tutorImage,
}: TutorCardProps) {
  const filteredSubjects = filterRelatedSubjects(relatedSubjects, currentSubject);
  const additionalSubjects = subjectsLength - relatedSubjects?.length;

  return (
    <div className={styles.wrapperBox} id="tutor-card-wrapper">
      <div className={styles.topBox} id="tutor-card-header">
        <div className={styles.tutorBox}>
          <a className={styles.avatarButton} href={tutorBioLink}>
            <Avatar
              alt={`${name} Tutor`}
              checkmark
              className={styles.styledAvatar}
              id="tutor-card-avatar"
              size={72}
              src={tutorImage}
            />
          </a>

          <div className={styles.tutorInfoBox} id="tutor-card-tutor-info-box">
            <h2 className={styles.tutorTitle} id="tutor-card-title">
              {name}
              {location && currentSubject && (
                <span>
                  : {location} {currentSubject} Tutor
                </span>
              )}
            </h2>
            <div className={styles.tutorSubheading} id="tutor-card-subtitle">
              {location ? (
                <>
                  Certified {currentSubject} tutor in {location}
                </>
              ) : (
                <>Certified {currentSubject} tutor</>
              )}
            </div>
          </div>
        </div>
      </div>

      <Divider />

      <div className={styles.middleBox} id="tutor-card-body">
        <div className={styles.middleBoxColumn} id="tutor-card-middle-box-column">
          <div>
            <h3 className={styles.middleBoxHeaders} id="tutor-card-middle-box-headers">
              Biography:
            </h3>
            <div className={styles.insideBiographyBox} id="tutor-card-body-bio">
              {bio}
            </div>
            <a className={styles.styledLinkUnderlined} href={tutorBioLink}>
              {location ? (
                <>
                  Read more about this {location} {currentSubject} Tutor
                </>
              ) : (
                <>Read more about this {currentSubject} Tutor</>
              )}
            </a>
          </div>

          {filteredSubjects?.length > 0 && (
            <div>
              <h3 className={styles.middleBoxHeaders}>Can also tutor:</h3>
              {filteredSubjects.map((subject) => (
                <a href={`${intlPrefix}${subject.path}`} key={`${intlPrefix}${subject.path}`}>
                  {subject.link_text}
                  <span key={`${intlPrefix}${subject.path}`}>,&nbsp;&nbsp;</span>
                </a>
              ))}
              {subjectsLength > 0 && <span>and {additionalSubjects} more subjects.</span>}
            </div>
          )}
        </div>

        <div className={styles.middleBoxColumn} id="tutor-card-body-education">
          <div>
            <h3 className={styles.middleBoxHeaders}>Education:</h3>
            {education.map((degree, index) => (
              <Fragment key={index}>
                <span dangerouslySetInnerHTML={{ __html: degree }} />
                <br />
              </Fragment>
            ))}
          </div>
          {testScores?.length > 0 && (
            <div className="test-scores" id="tutor-card-body-scores">
              <h4 className={styles.middleBoxHeaders}>Test Scores:</h4>
              {testScores?.map((testScore) => (
                <ReactMarkdown key={testScore.test_name}>
                  {`- ${testScore.test_name}: ${testScore.score}`}
                </ReactMarkdown>
              ))}
            </div>
          )}
        </div>
      </div>

      <Divider />

      <div className={styles.buttonBox} id="tutor-card-footer">
        {getStartedText && (
          <GetStartedButton target={bottomButtonTarget} variant="primary">
            {getStartedText}
          </GetStartedButton>
        )}
      </div>
    </div>
  );
}

export default TutorCard;
