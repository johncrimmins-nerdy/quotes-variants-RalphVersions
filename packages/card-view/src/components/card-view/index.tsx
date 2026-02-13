'use client';

import { ComponentProps } from 'react';
import useCardView from '../../hooks/use-card-view';
import CardViewGrid from '../card-view-grid';
import Carousel from '../carousel';

type CardViewGridProps = ComponentProps<typeof CardViewGrid>;
export type ViewType = 'grid' | 'carousel';

interface CardViewProps extends CardViewGridProps {
  /** Whether to show cards on desktop in a single column grid or carousel. */
  desktopView?: ViewType;
  /** Whether to show cards on mobile in a multi-column grid or carousel. */
  mobileView?: ViewType;
  /** Whether to show cards on tablet in a single column grid or carousel. */
  tabletView?: ViewType;
}

/**
 * A component that displays one or more cards either in grid or carousel format. This is the
 * base view that CardViewContainer and CardViewBlock use.
 */
function CardView({
  className,
  desktopColumns,
  desktopView,
  items,
  mobileColumns,
  mobileView,
  tabletColumns,
  tabletView,
}: CardViewProps) {
  const { spaceBetween, view } = useCardView({
    desktopColumns,
    desktopView,
    mobileColumns,
    mobileView,
    tabletColumns,
    tabletView,
  });

  if (view === 'carousel') {
    return (
      <Carousel
        arrows
        centerInsufficientSlides
        className={className}
        items={items}
        pagination
        spaceBetween={spaceBetween}
      />
    );
  } else {
    return (
      <CardViewGrid
        className={className}
        desktopColumns={desktopColumns}
        items={items}
        mobileColumns={mobileColumns}
        tabletColumns={tabletColumns}
      />
    );
  }
}

export default CardView;
