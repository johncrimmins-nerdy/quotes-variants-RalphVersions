import { SpotIllustrationBlockVariant } from '../@types/schema';

const useIllustrationContentBlockState = ({
  variant,
}: {
  variant: SpotIllustrationBlockVariant;
}) => {
  const imageTop = variant === SpotIllustrationBlockVariant.ImageTop;
  const orientation = imageTop ? 'flex-col items-center' : '';
  const textAlignment = imageTop ? 'text-center' : '';

  return {
    orientation,
    textAlignment,
  };
};

export default useIllustrationContentBlockState;
