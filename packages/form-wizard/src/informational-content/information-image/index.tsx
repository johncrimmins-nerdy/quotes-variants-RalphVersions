import NspImage, { DatoImageProps } from '@nrdy-marketing-engine/components/src/nsp-image';

interface InformationImageProps {
  content: string;
  image: DatoImageProps;
}

function InformationIllustration(informationImageProps: InformationImageProps) {
  return <NspImage {...informationImageProps.image} />;
}

export default InformationIllustration;
