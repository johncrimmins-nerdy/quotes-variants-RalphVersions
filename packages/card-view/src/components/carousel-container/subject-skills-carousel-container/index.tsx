import * as styles from './index.css';

import type {
  CarouselAtom,
  CarouselSearch,
  SubjectSearchResult,
} from '@nrdy-marketing-engine/card-view/src/types/carousel-container';

import Interpolation from '@nrdy-marketing-engine/interpolation/src/interpolation';
import getThumbnailUrl from '../../../helpers/get-thumbnail-url';
import Carousel from '../../carousel';
import CarouselCard from '../../carousel-card';

interface SubjectSkillsCarouselContainerProps {
  atoms?: CarouselAtom[];
  grade?: number;
  href?: CarouselSearch['href'];
  skills: SubjectSearchResult['skills'];
  subject: SubjectSearchResult['subject'];
}

const pluralize = (word: string, num: number) => (num === 1 ? `1 ${word}` : `${num} ${word}s`);

function buildTitle(atoms: CarouselAtom[], { name, skills }: SubjectSearchResult['skills'][0]) {
  const parts: string[] = [];
  if (atoms?.includes('total_skills') && skills) parts.push(pluralize('skill', skills.length));
  if (atoms?.includes('title')) parts.push(name);
  return parts.join(' ^ ');
}

function SubjectSkillsCarouselContainer({
  atoms,
  href,
  skills,
  subject,
  grade,
}: SubjectSkillsCarouselContainerProps) {
  return (
    <Carousel
      arrows
      equalHeights
      header={<h2 className={styles.heading}>{subject?.subject_name || '...'}</h2>}
      pagination
      spaceBetween={24}
    >
      {[
        // render an Adaptive Assessment card if we have fetched the subject
        ...(subject
          ? [
              <CarouselCard
                clickable
                href="/membership/signup"
                imageSrc={getThumbnailUrl({ grade, variation: 1 })}
                key="assessment"
                title={`Adaptive Assessment ^ ${subject?.subject_name || '...'}`}
              />,
            ]
          : []),
        // render a card for each skill if we have fetched them (otherwise show loading skeleton)
        ...(skills
          ? skills.map((skill, index) => (
              <CarouselCard
                clickable={Boolean(href)}
                href={href && new Interpolation(skill).parse(href)}
                imageSrc={getThumbnailUrl({ grade, variation: index + 2 })}
                key={skill.id}
                title={buildTitle(atoms, skill)}
              />
            ))
          : [...Array(3)].map((_, index) => <CarouselCard imageSrc="" key={index} skeleton />)),
      ]}
    </Carousel>
  );
}

export default SubjectSkillsCarouselContainer;
