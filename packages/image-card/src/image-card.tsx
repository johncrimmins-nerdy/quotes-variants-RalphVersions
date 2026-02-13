import { Media, MediaBlock } from '@nrdy-marketing-engine/components';
import { twMerge } from 'tailwind-merge';
import { StructuredText, StructuredTextContent } from '@nrdy-marketing-engine/structured-text';

interface ImageCardProps {
  _modelApiKey?: 'image_card';
  className?: string;
  content: StructuredTextContent;
  href?: string;
  image: Media;
}

const ImageCardWrapper = ({ clickableCard, cardClasses, href, children }) => (
  <>
    {clickableCard ? (
      <a className={cardClasses} href={href}>
        {children}
      </a>
    ) : (
      <div className={cardClasses}>{children}</div>
    )}
  </>
);

const ImageCard = ({ href, content, image, className }: ImageCardProps) => {
  const cardClasses = twMerge(
    'flex flex-1 flex-col shadow-[0px_0px_4px_2px_rgba(0,0,0,0.2)] items-center rounded overflow-hidden h-full bg-white',
    className
  );
  const clickableCard = !!href;

  return (
    <ImageCardWrapper cardClasses={cardClasses} clickableCard={clickableCard} href={href}>
      {image && <MediaBlock media={image} />}
      <StructuredText
        className="p-6 w-full break-normal accessible-anchor"
        content={content}
        eyebrowClassName="normal-case font-semibold tracking-normal"
        headingClassName="font-semibold"
      />
    </ImageCardWrapper>
  );
};

export default ImageCard;
