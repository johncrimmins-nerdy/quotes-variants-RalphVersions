import type { StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import type { CarouselItemSearch, CarouselSubjectSearch } from '../../types/carousel-container';

import StructuredText from '@nrdy-marketing-engine/structured-text/src/structured-text';
import DynamicCarouselContainer from './dynamic-carousel-container';

interface CarouselContainerProps {
  footer?: StructuredTextContent;
  heading?: StructuredTextContent;
  search: [CarouselItemSearch | CarouselSubjectSearch];
}

/**
 * Wraps the client-side DynamicCarouselContainer component as a server-side component,
 * so that we can prepare its input props on the server.
 */
function CarouselContainer({ heading, footer, search: [search] }: CarouselContainerProps) {
  return (
    <>
      {heading && (
        <StructuredText className="mb-8" containerClassName="container-xl" content={heading} />
      )}
      <DynamicCarouselContainer search={search} />
      {footer && (
        <StructuredText className="mt-8" containerClassName="container-xl" content={footer} />
      )}
    </>
  );
}

export default CarouselContainer;
