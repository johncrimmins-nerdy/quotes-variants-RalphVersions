import type ButtonCard from '@nrdy-marketing-engine/components/src/button-card';
import type MediaBlock from '@nrdy-marketing-engine/components/src/media-block';
import type PriceCard from '@nrdy-marketing-engine/components/src/price-card';
import {
  NspComponent,
  NspComponentProps,
  isNspComponent,
} from '@nrdy-marketing-engine/nsp-component';
import type { StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import StructuredText from '@nrdy-marketing-engine/structured-text/src/structured-text';
import { default as classNames, default as clsx } from 'clsx';
import { ComponentProps, ReactNode } from 'react';
import { ColumnLayout, ItemLayout } from '../@types/grid';

type GridItem =
  | NspComponentProps<
      ComponentProps<
        typeof MediaBlock | typeof ButtonCard | typeof StructuredText | typeof PriceCard
      >
    >
  | ReactNode;

export interface GridContainerProps {
  _modelApiKey?: 'grid_container';
  /** Specifies the number of columns in the grid at each breakpoint (mobile, tablet, desktop) */
  columns: ColumnLayout;
  /** The size of the container */
  containerSize?: 'md' | 'lg' | 'xl';
  /** Structured text content to be rendered underneath the grid */
  footer?: StructuredTextContent;
  /** Aligns the footer text to the left, center, or right */
  footerAlignment?: 'left' | 'center';
  /** Structured text content to be rendered above the grid */
  heading?: StructuredTextContent;
  /** Aligns the heading text to the left, center, or right */
  headingAlignment?: 'left' | 'center';
  /** Maps to the list of items, providing the number of columns and rows that each item takes up (defaults to 1) */
  itemLayout?: ItemLayout[];
  /** The list of items to render within the grid, they can be NSP Components, strings or React elements */
  items: GridItem[];
  spaced?: boolean;
}

interface GridItemProps {
  item: GridItem;
  layout: ItemLayout;
}

/* Dynamic Tailwind classes to always include:
   col-span-1 col-span-2 col-span-3 col-span-4 col-span-5 col-span-6 col-span-7 col-span-8 col-span-9 col-span-10 col-span-11 col-span-12
   row-span-1 row-span-2 row-span-3 row-span-4 row-span-5 row-span-6 row-span-7 row-span-8 row-span-9 row-span-10 row-span-11 row-span-12
   md:col-span-1 md:col-span-2 md:col-span-3 md:col-span-4 md:col-span-5 md:col-span-6 md:col-span-7 md:col-span-8 md:col-span-9 md:col-span-10 md:col-span-11 md:col-span-12
   md:row-span-1 md:row-span-2 md:row-span-3 md:row-span-4 md:row-span-5 md:row-span-6 md:row-span-7 md:row-span-8 md:row-span-9 md:row-span-10 md:row-span-11 md:row-span-12
   xl:col-span-1 xl:col-span-2 xl:col-span-3 xl:col-span-4 xl:col-span-5 xl:col-span-6 xl:col-span-7 xl:col-span-8 xl:col-span-9 xl:col-span-10 xl:col-span-11 xl:col-span-12
   xl:row-span-1 xl:row-span-2 xl:row-span-3 xl:row-span-4 xl:row-span-5 xl:row-span-6 xl:row-span-7 xl:row-span-8 xl:row-span-9 xl:row-span-10 xl:row-span-11 xl:row-span-12
*/

function GridItem({ item, layout }: GridItemProps) {
  const { mobile_cols, mobile_rows, tablet_cols, tablet_rows, desktop_cols, desktop_rows } =
    layout || {};

  const gridClasses = classNames(
    `col-span-${mobile_cols || 1}`,
    `row-span-${mobile_rows || 1}`,
    `md:col-span-${tablet_cols || 1}`,
    `md:row-span-${tablet_rows || 1}`,
    `xl:col-span-${desktop_cols || 1}`,
    `xl:row-span-${desktop_rows || 1}`
  );

  return (
    <div className={gridClasses}>
      {isNspComponent(item) && typeof item !== 'string' ? <NspComponent {...item} /> : item}
    </div>
  );
}

/* Dynamic Tailwind classes to always include:
   grid-cols-1 grid-cols-2 grid-cols-3 grid-cols-4 grid-cols-5 grid-cols-6 grid-cols-7 grid-cols-8 grid-cols-9 grid-cols-10 grid-cols-11 grid-cols-12
   md:grid-cols-1 md:grid-cols-2 md:grid-cols-3 md:grid-cols-4 md:grid-cols-5 md:grid-cols-6 md:grid-cols-7 md:grid-cols-8 md:grid-cols-9 md:grid-cols-10 md:grid-cols-11 md:grid-cols-12
   xl:grid-cols-1 xl:grid-cols-2 xl:grid-cols-3 xl:grid-cols-4 xl:grid-cols-5 xl:grid-cols-6 xl:grid-cols-7 xl:grid-cols-8 xl:grid-cols-9 xl:grid-cols-10 xl:grid-cols-11 xl:grid-cols-12
*/

function Grid({ children, columns }: { children: ReactNode; columns: ColumnLayout }) {
  const classes = classNames([
    'grid gap-4 md:gap-6 grid-flow-row container-xl', // base grid
    `grid-cols-${columns.mobile || 1}`, // mobile columns
    `md:grid-cols-${columns.tablet || 1}`, // tablet columns
    `xl:grid-cols-${columns.desktop || 1}`, // desktop columns
  ]);

  return <div className={classes}>{children}</div>;
}

function GridContainer({
  columns,
  containerSize = 'xl',
  footer,
  footerAlignment = 'center',
  heading,
  headingAlignment = 'center',
  itemLayout = [],
  items,
  spaced,
}: GridContainerProps) {
  // Conditionally render the component based on 'spaced'

  const wrapperProps = spaced
    ? { className: 'py-8 md:py-12 xl:py-18' }
    : { className: clsx(`container-${containerSize}`) };

  return (
    <div {...wrapperProps}>
      <StructuredText
        className={clsx(`mb-12 md:mb-16 text-${headingAlignment}`)}
        containerClassName={clsx(`container-${containerSize}`)}
        content={heading}
      />
      <Grid columns={columns}>
        {items.map((item, index) => (
          <GridItem item={item} key={index} layout={itemLayout[index]} />
        ))}
      </Grid>
      <StructuredText
        className={clsx(` mt-12 md:mt-16 text-${footerAlignment}`)}
        containerClassName={clsx(`container-${containerSize}`)}
        content={footer}
      />
    </div>
  );
}

export default GridContainer;
