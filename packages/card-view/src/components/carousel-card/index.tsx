import { Heading } from '@nrdy-marketing-engine/components';
import clsx from 'clsx';
import Image from 'next/image';
import { useCallback, useRef } from 'react';
import * as styles from './index.css'; // Import the modular CSS

type CarouselCardProps = {
  body?: React.ReactNode;
  clickable?: boolean;
  footer?: React.ReactNode;
  href?: string;
  imageSrc?: string;
  skeleton?: boolean;
  title?: string;
};

const assetPath = (src: string) =>
  src && !src.startsWith('http') && !src.startsWith('/')
    ? `${process.env.NEXT_PUBLIC_ASSETS_DOMAIN || ''}/${src}`
    : src;

// TODO: This card is functionally similar to BlueshiftUI's MediaCard, albeit with no dependency on MUI.
// We should consider consolidating these two components.

const CarouselCard = ({
  body,
  clickable,
  footer,
  href,
  imageSrc,
  skeleton,
  title,
}: CarouselCardProps) => {
  const ref = useRef<HTMLDivElement & HTMLAnchorElement>(null);

  const handleClick = useCallback(() => {
    // find first hyperlink within the card and click it
    ref.current?.querySelector('a')?.click();
  }, [ref]);

  const Tag = clickable && href ? 'a' : 'div';
  return (
    <Tag
      className={clsx(styles.card, { [styles.clickable]: clickable })}
      href={clickable ? href : null}
      onClick={clickable && !href ? handleClick : null}
      ref={ref}
    >
      {typeof imageSrc === 'string' && (
        <div className={styles.imageContainer}>
          {imageSrc && <Image alt={title} fill src={assetPath(imageSrc)} unoptimized />}
        </div>
      )}
      {title && (
        <Heading className={styles.title} eyebrowClassName={styles.eyebrow}>
          {title}
        </Heading>
      )}
      {body && <div className={styles.body}>{body}</div>}
      {skeleton && <div className={styles.skeleton} />}
      {footer && <div className={styles.footer}>{footer}</div>}
    </Tag>
  );
};

export default CarouselCard;
