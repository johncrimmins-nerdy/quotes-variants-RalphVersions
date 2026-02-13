import {
  NspComponent,
  NspComponentProps,
  isNspComponent,
} from '@nrdy-marketing-engine/nsp-component';
import { StructuredText, StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import { ReactNode } from 'react';

export interface TwoColumnContainerProps {
  _modelApiKey?: 'two_column_container';
  /** An optional structured-text footer to render below the grid.  */
  footer?: string | StructuredTextContent;
  /** An optional structured-text heading to render above the grid. */
  heading?: string | StructuredTextContent;
  /** An optional class name to apply to the heading container. */
  headingContainerClassname?: string;
  /** The blocks or components to render within the grid. Each pair of items takes up one row. */
  items: (ReactNode | NspComponentProps)[];
  /** Whether to reverse the order of columns on desktop. */
  reverse?: boolean;
  /** Whether to alternately reverse the order of columns on desktop. */
  reverseAlternateRows?: boolean;
  /** Whether to align the text to the center (true) or the left (false). */
  textAlignment?: string;
  /** Whether to use the v2 theme. */
  v2theme?: boolean;
}

function getOrder(index: number, reverse: boolean, reverseAlternateRows: boolean) {
  const oddRow = Math.floor(index / 2) % 2;
  const reverseAdjustment = 1 - (index % 2) * 2; // +1 or -1
  return (
    index + ((reverse ? 1 : 0) ^ ((reverseAlternateRows ? 1 : 0) & oddRow)) * reverseAdjustment
  );
}

/* Dynamic Tailwind classes to always include:
   md:order-0 md:order-1 md:order-2 md:order-3 md:order-4 md:order-5 md:order-6
   md:order-7 md:order-8 */

/**
 * A container that lays out its children sequentially on mobile and in two columns on desktop,
 * conditionally reversing the column order.
 */
function TwoColumnContainer({
  heading,
  headingContainerClassname,
  items,
  footer,
  reverse = false,
  reverseAlternateRows = true,
  textAlignment = 'text-center',
  v2theme = false,
}: TwoColumnContainerProps) {
  return (
    <>
      <StructuredText
        className={`mb-12 md:mb-16 ${textAlignment}`}
        containerClassName={headingContainerClassname}
        content={heading}
      />

      <div className="grid grid-flow-row grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center container-xl">
        {items.map((item, index) => (
          <div className={`md:order-${getOrder(index, reverse, reverseAlternateRows)}`} key={index}>
            {isNspComponent(item) ? <NspComponent {...item} v2Theme={v2theme} /> : ''}
          </div>
        ))}
      </div>

      <StructuredText
        className={`mt-12 md:mt-16 ${textAlignment}`}
        content={footer}
        contentClassName="prose-sm"
      />
    </>
  );
}

export default TwoColumnContainer;
