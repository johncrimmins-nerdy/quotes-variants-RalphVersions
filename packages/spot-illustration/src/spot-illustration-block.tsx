import { Heading, Media, MediaBlock } from '@nrdy-marketing-engine/components';
import { SpotIllustrationBlockVariant } from '../@types/schema';
import useIllustrationContentBlockState from './spot-illustration-block-state';

interface SpotIllustrationBlockProps {
  heading: string;
  image?: Media;
  subtext: string;
  variant?: SpotIllustrationBlockVariant;
}

const SpotIllustrationBlock = ({
  image,
  heading,
  subtext,
  variant = SpotIllustrationBlockVariant.ImageTop,
}: SpotIllustrationBlockProps) => {
  const { orientation, textAlignment } = useIllustrationContentBlockState({ variant });

  return (
    <div aria-label={`${heading} Spot illustration`} className={`flex ${orientation}`}>
      {image && (
        <span className="flex justify-center p-1">
          <MediaBlock media={image} />
        </span>
      )}
      <div className={`flex flex-col ${textAlignment} p-2 prose-h3:text-2xl`}>
        <Heading className="mb-1">{heading}</Heading>
        <p>{subtext}</p>
      </div>
    </div>
  );
};

export default SpotIllustrationBlock;
