import { StructuredText, StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import { ComponentProps } from 'react';
import Testimonial from './testimonial';

interface TestimonialContainerProps extends ComponentProps<typeof Testimonial> {
  /** An optional footer structed text block to render under the testimonial. */
  footer?: StructuredTextContent;
}

/**
 * Renders a user testimonial as a container-level component with an optional footer.
 */
function TestimonialContainer({
  contentClassName = 'md:leading-relaxed md:text-2xl',
  footer,
  ...rest
}: TestimonialContainerProps) {
  return (
    <>
      <Testimonial contentClassName={contentClassName} {...rest} />
      <StructuredText className="mt-8" content={footer} />
    </>
  );
}

export default TestimonialContainer;
