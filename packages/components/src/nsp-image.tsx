import Image, { ImageProps } from 'next/image';
import { isNil, omitBy } from '@s-libs/micro-dash';
import assetPath from './asset-path';

type VALID_LAYOUT_VALUES = 'fill' | 'fixed' | 'intrinsic' | 'responsive';

export interface DatoImageProps extends Omit<ImageProps, 'src'> {
  alt: string;
  customData?: {
    [key: string]: string | number | `${number}`;
    h?: number | `${number}`;
    height?: number | `${number}`;
    w?: number | `${number}`;
    width?: number | `${number}`;
  };
  focalPoint?: {
    x: string | number;
    y: string | number;
  };
  height: number | `${number}`;
  layout?: VALID_LAYOUT_VALUES;
  url: string;
  width: number | `${number}`;
}

export function imgixSrc(image: DatoImageProps) {
  const src = assetPath(image.url);
  const [path, queryString] = src.split('?');
  const queryParams = Object.fromEntries(new URLSearchParams(queryString || ''));
  const { w, h, width, height, ...customData } = image.customData || {};

  const newParams = omitBy(
    {
      fit: 'crop',
      crop: 'focalpoint',
      'fp-x': image.focalPoint?.x,
      'fp-y': image.focalPoint?.y,
      ...queryParams,
      ...customData,
      w: w || width || image.width,
      h: h || height || image.height,
    },
    isNil
  ) as Record<string, string>;

  return `${path}?${new URLSearchParams(newParams).toString()}`;
}

function NspImage(image: DatoImageProps) {
  const { customData, alt, height, layout, width, ...imageProps } = image;
  const { w, h, width: customWidth, height: customHeight } = customData || {};

  return (
    <Image
      alt={alt}
      height={h || customHeight || height}
      layout={layout}
      objectFit="cover"
      src={imgixSrc(image)}
      unoptimized
      width={w || customWidth || width}
      {...imageProps}
    />
  );
}

export default NspImage;
