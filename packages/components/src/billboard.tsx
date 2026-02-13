import { Button } from '@nrdy-marketing-engine/button';
import GridLayout from './grid-layout';
import Image from 'next/image';
import ComponentGroup from './component-group';
import assetPath from './asset-path';

export interface BillboardArgs {
  button: {
    [key: string]: any;
    text: string;
  };
  eyebrow?: string;
  heading?: string;
  image: {
    [key: string]: any;
    alt: string;
    url: string;
  };
  subheading?: string;
}

/**
 * A component for displaying a very large hero with a background image.
 */
function Billboard({ button, eyebrow, heading, image, subheading }: BillboardArgs) {
  return (
    <>
      <div className="billboard relative">
        <div className="billboard-image_wrap bg-gray-900 bg-opacity-25 w-full max-w-screen-2xl h-screen md:h-96  absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Image
            alt={image.alt}
            layout="fill"
            objectFit="cover"
            priority
            src={assetPath(image.url)}
            unoptimized
          ></Image>
        </div>
        <div className="flex items-center h-screen md:h-96 z-0 relative">
          <ComponentGroup className="w-full">
            <GridLayout className="text-center text-white gap-y-0">
              {eyebrow && <p className="uppercase">{eyebrow}</p>}
              {heading && (
                <h1 className="billboard-headline text-2xl font-semibold md:text-3xl">{heading}</h1>
              )}
              {subheading && <h3 className="billboard-subhead">{subheading}</h3>}
              <Button text={button.text} variant="primary" />
            </GridLayout>
          </ComponentGroup>
        </div>
      </div>
    </>
  );
}

export default Billboard;
