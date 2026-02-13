'use client';

import * as styles from './index.css';

import Collapse from '@mui/material/Collapse';
import Avatar from '@nrdy-marketing-engine/avatar/src/index';
import React from 'react';

interface GalleryReviewCardProps {
  cardString: string;
  name: string;
  reviewerImage: string;
  reviewerImageAlt: string;
}

function GalleryReviewCard({
  name,
  reviewerImage,
  reviewerImageAlt,
  cardString,
}: GalleryReviewCardProps) {
  const [expanded, setExpanded] = React.useState(false);

  const handleChange = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <div className={styles.wrapperBox}>
      <div className={styles.avatarBox}>
        <Avatar alt={reviewerImageAlt} size={72} src={reviewerImage} />
      </div>
      <div className={styles.nameHeader}>{name}</div>
      <Collapse collapsedSize={96} in={expanded}>
        <div className={expanded ? styles.textBodyExpanded : styles.textBody}>{cardString}</div>
      </Collapse>
      <a className={styles.styledLink} onClick={handleChange}>
        {expanded ? 'Read Less' : 'Read More'}
      </a>
    </div>
  );
}

export default GalleryReviewCard;
