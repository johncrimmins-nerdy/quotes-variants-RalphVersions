// disable auto-story
import {
  NspComponent,
  NspComponentProps,
  isNspComponent,
} from '@nrdy-marketing-engine/nsp-component';
import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface CardViewGridProps {
  /** Any extra classes to apply to the container. */
  className?: string;
  /** Number of cards to fit horizontally within the container. */
  desktopColumns?: 1 | 2 | 3 | 4 | 5 | 6;
  /** The cards or components to render within the view.*/
  items: NspComponentProps[] | ReactNode[];
  /** Number of cards to fit horizontally within the container on mobile. */
  mobileColumns?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Number of cards to fit horizontally within the container on tablet. */
  tabletColumns?: 1 | 2 | 3 | 4 | 5 | 6;
}

/* Dynamic Tailwind classes to always include:
   grid-cols-1 grid-cols-2 grid-cols-3 grid-cols-4 grid-cols-5 grid-cols-6
   md:grid-cols-1 md:grid-cols-2 md:grid-cols-3 md:grid-cols-4 md:grid-cols-5 md:grid-cols-6
   lg:grid-cols-1 lg:grid-cols-2 lg:grid-cols-3 lg:grid-cols-4 lg:grid-cols-5 lg:grid-cols-6 */

/**
 * Renders one or more cards within a grid view with different number of columns
 * at different device breakpoints.
 */
function CardViewGrid({
  className,
  desktopColumns = 1,
  items,
  mobileColumns = 1,
  tabletColumns = mobileColumns,
}: CardViewGridProps) {
  const classNames = twMerge(
    `container-xl grid grid-flow-row gap-6`,
    `grid-cols-${mobileColumns}`,
    `md:grid-cols-${tabletColumns}`,
    `lg:grid-cols-${desktopColumns}`,
    className
  );

  return (
    <div className={classNames}>
      {items.map((item, index) => (
        <div className="flex flex-col" key={index}>
          {isNspComponent(item) ? <NspComponent {...item} key={index} /> : item}
        </div>
      ))}
    </div>
  );
}

export default CardViewGrid;
