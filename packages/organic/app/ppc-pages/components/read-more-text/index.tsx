'use client';

import * as styles from './index.css';

import { StructuredTextProps } from '@nrdy-marketing-engine/structured-text/@types/schema';
import clsx from 'clsx';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const StructuredText = dynamic(
  () => import('@nrdy-marketing-engine/structured-text/src/structured-text'),
  { ssr: false }
);

interface ReadMoreTextProps extends StructuredTextProps {
  centered?: boolean;
}

export default function ReadmeMoreText(textProps: ReadMoreTextProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleExpandClick = (event) => {
    event.preventDefault();
    setIsExpanded(true);
  };

  return (
    <div className={clsx(styles.container, textProps.centered && styles.centered)}>
      {isExpanded ? (
        <div className={styles.expandableText}>
          <StructuredText {...textProps} />
        </div>
      ) : (
        <div className={styles.readMoreLink} onClick={handleExpandClick}>
          <div className={clsx(styles.dropdownArrow, 'dropdown-arrow')} />
          Expand to Read More
        </div>
      )}
    </div>
  );
}
