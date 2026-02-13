import * as sharedStyles from '../index.css';

import Content from '@nrdy-marketing-engine/components/src/content';

interface InformationGuaranteeProps {
  content: string;
}

function InformationGuarantee(informationGuaranteeProps: InformationGuaranteeProps) {
  return (
    <Content className={sharedStyles.mainContent}>{informationGuaranteeProps.content}</Content>
  );
}

export default InformationGuarantee;
