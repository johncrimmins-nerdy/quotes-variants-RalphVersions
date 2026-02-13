import Image from 'next/image';
import { PressBarProps } from '../@types/schema';

function PressBarTextPairs({ textPairs }: { textPairs: PressBarProps['textPairs'] }) {
  return (
    <>
      {textPairs.map((d, index) => (
        <div className="p-[10px]" key={index}>
          <div
            aria-label="text_title"
            className="flex font-times text-[20px] leading-[20px] font-[400] tracking-[0.5px] content-center justify-center"
          >
            {d.textTitle}
          </div>
          <div
            aria-label="subtext"
            className="flex font-arial text-[10px] leading-[10px] font-[400] tracking-[0.26px] content-center justify-center"
          >
            {d.subtext.toUpperCase()}
          </div>
        </div>
      ))}
    </>
  );
}

function PressBarImages({ images }: { images: PressBarProps['images'] }) {
  return (
    <>
      {images.map((d, index) => (
        <div className="p-[10px] flex content-center justify-center" key={index}>
          <Image alt={d.alt} height={28} src={d.url} unoptimized width={44}></Image>
        </div>
      ))}
    </>
  );
}

const textStyles = 'p-[10px] font-sans font-[700] leading-[21px] text-sm';

/**
 * a press bar
 **/
const PressBar = ({ images, imagesHeading, textPairHeading, textPairs }: PressBarProps) => {
  return (
    <>
      {/* desktop */}
      <div className="h-[90px] hidden lg:flex flex-row flex-wrap content-center justify-center items-center">
        <span className="flex flex-row items-center">
          <span className={textStyles}>{imagesHeading.toUpperCase()}</span>
          <PressBarImages images={images} />
        </span>
        <span className="flex flex-row items-center">
          <span className={textStyles}>{textPairHeading.toUpperCase()}</span>
          <PressBarTextPairs textPairs={textPairs} />
        </span>
      </div>
      {/* mobile */}
      <div className="flex lg:hidden content-center flex-col justify-center items-center">
        <span className={textStyles}>{imagesHeading.toUpperCase()}:</span>
        <span className="sm:p-[10px] sm:flex sm:flex-wrap sm:justify-center grid grid-cols-3 gap-3">
          <PressBarImages images={images} />
        </span>
        <span className={textStyles}>{textPairHeading.toUpperCase()}:</span>
        <span className="flex flex-wrap justify-center">
          <PressBarTextPairs textPairs={textPairs} />
        </span>
      </div>
    </>
  );
};

export default PressBar;
