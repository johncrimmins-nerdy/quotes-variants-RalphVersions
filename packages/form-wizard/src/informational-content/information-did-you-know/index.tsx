import * as sharedStyles from '../index.css';

import Content from '@nrdy-marketing-engine/components/src/content';
import FixedIllustration, { Illustration } from '../fixed-illustration';

interface InformationDidYouKnowProps {
  content: string;
  illustration: Illustration;
}

function InformationDidYouKnow(informationDidYouKnowProps: InformationDidYouKnowProps) {
  return (
    <>
      <h3 className={sharedStyles.headingText}>DID YOU KNOW?</h3>
      {informationDidYouKnowProps.illustration && (
        <FixedIllustration illustrationType={informationDidYouKnowProps.illustration} />
      )}
      <Content className={sharedStyles.mainContent}>{informationDidYouKnowProps.content}</Content>
    </>
  );
}

export default InformationDidYouKnow;
