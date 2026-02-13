import * as styles from './index.css';

import { StaticImageData } from 'next/image';
import peopleImg from './people.png';
import starsImg from './stars.png';

export enum Illustration {
  people = 'people',
  stars = 'stars',
}

const imageParams: Record<Illustration, { alt: string; image: StaticImageData }> = {
  [Illustration.people]: { image: peopleImg, alt: 'people' },
  [Illustration.stars]: { image: starsImg, alt: 'stars' },
};

const FixedIllustration = ({ illustrationType }: { illustrationType?: Illustration }) => {
  if (!illustrationType || !Object.values(Illustration).includes(illustrationType)) {
    return null;
  }

  const { image, alt } = imageParams[illustrationType];

  return (
    <img
      alt={alt}
      className={styles.image}
      height={image.height}
      src={image.src}
      width={image.width}
    />
  );
};

export default FixedIllustration;
