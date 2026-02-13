import * as sharedStyles from '../index.css';
import * as styles from './index.css';

import Content from '@nrdy-marketing-engine/components/src/content';
import NspImage, { DatoImageProps } from '@nrdy-marketing-engine/components/src/nsp-image';

interface InformationIllustrationProps {
  content: string;
  illustration: DatoImageProps;
}

function InformationIllustration(informationIllustrationProps: InformationIllustrationProps) {
  const imageProps = {
    ...informationIllustrationProps.illustration,
    width: 24,
    height: 24,
  };

  return (
    <>
      <NspImage className={styles.image} {...imageProps} />
      <Content className={sharedStyles.mainContent}>{informationIllustrationProps.content}</Content>
    </>
  );
}

export default InformationIllustration;
