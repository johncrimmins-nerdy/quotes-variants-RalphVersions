import * as sharedStyles from '../index.css';

import Content from '@nrdy-marketing-engine/components/src/content';

interface InformationContentProps {
  content: string;
}

function InformationContent(informationContentProps: InformationContentProps) {
  return <Content className={sharedStyles.mainContent}>{informationContentProps.content}</Content>;
}

export default InformationContent;
