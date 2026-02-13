import * as styles from './index.css';

import { NspComponent, NspComponentProps } from '@nrdy-marketing-engine/nsp-component';
import clsx from 'clsx';
import Layout from './layout';

interface InformationalContentProps {
  body: [NspComponentProps];
  className?: string;
}

function InformationalContent(informationalContentProps: InformationalContentProps) {
  const informationalContentPiece = informationalContentProps.body.at(0);
  const className = clsx(
    styles.sharedLayout,
    informationalContentPiece?._modelApiKey === 'information_image'
      ? styles.imageLayout
      : styles.defaultLayout
  );

  return (
    <Layout className={className}>
      <NspComponent {...informationalContentPiece} />
    </Layout>
  );
}

export default InformationalContent;
