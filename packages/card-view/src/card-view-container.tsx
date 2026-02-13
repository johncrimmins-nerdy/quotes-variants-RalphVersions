import { StructuredText, StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import { ComponentProps } from 'react';
import CardView from './components/card-view';

interface CardViewContainerProps extends ComponentProps<typeof CardView> {
  /** An optional class name to apply to the container. */
  containerClassName?: string;
  /** An optional structured-text footer to render below the cards.  */
  footer?: StructuredTextContent;
  /** An optional structured-text heading to render above the cards. */
  heading?: StructuredTextContent;
  /** The alignment of the heading and footer text. */
  headingFooterAlignment?: string;
}

/**
 * A container that displays one or more cards either in grid or carousel format, with
 * a header and footer.
 */
function CardViewContainer({
  containerClassName,
  footer,
  heading,
  headingFooterAlignment = 'text-center',
  ...rest
}: CardViewContainerProps) {
  const containerProp = containerClassName ? containerClassName : undefined;
  return (
    <>
      <StructuredText
        className={`mb-8 ${headingFooterAlignment}`}
        containerClassName={containerProp}
        content={heading}
      />
      <CardView className={containerProp} {...rest} />
      <StructuredText
        className={`mt-8 ${headingFooterAlignment}`}
        containerClassName={containerProp}
        content={footer}
      />
    </>
  );
}

export default CardViewContainer;
