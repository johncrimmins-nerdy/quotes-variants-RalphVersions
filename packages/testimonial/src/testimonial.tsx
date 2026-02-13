import { Image, ResponsiveImageType } from 'react-datocms/image';
import { twMerge } from 'tailwind-merge';
import Quote from './quote.svg?svgr';

interface TestimonialProps {
  /** Extra classes to apply to the container div. */
  className?: string;
  /** The content of the testimonial, as a plain unformatted string. */
  content: string;
  /** Extra classes to apply to the content area. */
  contentClassName?: string;
  /** A Dato Image of the client. If blank, a quotation mark is rendered instead. */
  image?: ResponsiveImageType;
  /** The name of the client giving the testimonial. */
  name: string;
}

/**
 * Renders a user testimonial with or without an avatar image.
 */
function Testimonial({ className, content, name, image, contentClassName }: TestimonialProps) {
  const imageClasses = 'rounded-full m-auto mb-6';
  image = image && {
    alt: 'Author profile picture',
    ...image,
    width: 80,
    height: 80,
    aspectRatio: 1,
  };

  return (
    <div className={twMerge('container-md text-center', className)}>
      {image ? <Image className={imageClasses} data={image} /> : <Quote className="m-auto mb-4" />}
      <div className={twMerge('italic leading-loose text-xl', contentClassName)}>{content}</div>
      {name && <div className="mt-6">— {name}</div>}
    </div>
  );
}

export default Testimonial;
