'use client';

import * as styles from './index.css';

import {
  NspComponent,
  NspComponentProps,
  isNspComponent,
} from '@nrdy-marketing-engine/nsp-component';
import clsx from 'clsx';
import dynamic from 'next/dynamic';
import { ComponentProps, RefObject, useRef, useState } from 'react';
import CarouselArrows from './carousel-arrows';

const SwiperClient = dynamic(() => import('./swiper-client'));

type CarouselProps = Omit<ComponentProps<typeof SwiperClient>, 'children'> & {
  /** Whether to show arrow buttons in the carousel */
  arrows?: boolean;
  children?: NspComponentProps[] | React.ReactNode[];
  className?: string;
  /** Set to true in order to set all carousel items to stretch to the same height. */
  equalHeights?: boolean;
  /** Any HTML or components to display before the carousel and to the left of the arrows. */
  header?: React.ReactNode;
  /** An alternative to `children`, for when rendering NSP objects as `children` is inappropriate. */
  items?: NspComponentProps[] | React.ReactNode[];
  /** Whether to show pagination. */
  pagination?: boolean;
};

/**
 * Renders a custom carousel via the swiper library.
 */
function Carousel({
  items,
  arrows,
  children = items,
  className,
  equalHeights,
  header,
  pagination,
  spaceBetween = 12,
  ...props
}: CarouselProps) {
  const [locked, setLocked] = useState(true);

  const buttons = useRef<{
    nextEl: RefObject<HTMLButtonElement>;
    prevEl: RefObject<HTMLButtonElement>;
  }>({ nextEl: useRef<HTMLButtonElement>(null), prevEl: useRef<HTMLButtonElement>(null) });

  return (
    <div className={clsx(styles.root, className)}>
      {(header || arrows) && (
        <div className={clsx(styles.header)}>
          {header && <div>{header}</div>}
          {arrows && <CarouselArrows hidden={locked} ref={buttons} />}
        </div>
      )}
      <div className={styles.main}>
        <SwiperClient
          className={clsx(styles.carousel, {
            [styles.paginate]: pagination,
            [styles.equalHeights]: equalHeights,
          })}
          mousewheel={{ forceToAxis: true }}
          navigation={{
            disabledClass: 'Mui-disabled',
            nextEl: buttons.current?.nextEl.current,
            prevEl: buttons.current?.prevEl.current,
          }}
          onLock={setLocked.bind(this, true)}
          onUnlock={setLocked.bind(this, false)}
          pagination={
            pagination && {
              clickable: true,
              dynamicBullets: true,
              dynamicMainBullets: 10,
              type: 'bullets',
            }
          }
          slidesPerGroupAuto
          slidesPerView="auto"
          spaceBetween={spaceBetween}
          {...props}
        >
          {children.map((child, index) =>
            isNspComponent(child) ? <NspComponent key={index} {...child} /> : child
          )}
        </SwiperClient>
      </div>
    </div>
  );
}

export default Carousel;
