import { isUndefined, omitBy } from '@s-libs/micro-dash';
import classNames from 'classnames';
import dynamic from 'next/dynamic';
import { Image, ResponsiveImageType } from 'react-datocms/image';
import { twMerge } from 'tailwind-merge';

const ReactPlayer = dynamic(() => import('react-player/lazy'));

export interface Media {
  customData?: {
    [key: string]: string | number;
    h?: number;
    w?: number;
  };
  focalPoint?: {
    x: string | number;
    y: string | number;
  };
  responsiveImage?: ResponsiveImageType;
  video?: {
    streamingUrl: string;
  };
}
export interface MediaBlockProps {
  _modelApiKey?: 'media_block';
  className?: string;
  media: Media;
}

function imageClassName({ media, className }: MediaBlockProps): string {
  const { shape, shadow } = media.customData || {};

  return twMerge(
    classNames({
      ['rounded-[1000px]']: shape === 'circle',
      ['rounded-[4rem_0_4rem_0]']: shape === 's',
      ['rounded-[0_4rem_0_4rem]']: shape === 's-inverse',
      ['rounded-[0_0_1000px_1000px]']: shape === 'u',
      ['rounded-[1000px_1000px_0_0]']: shape === 'u-inverse',
      ['shadow-lg']: shadow === 'soft',
      ['shadow-lg border-r-4 border-b-4 border-transparent']: shadow === 'soft-detached',
      ['shadow-[1rem_1rem_0_0_rgba(0,0,0,0.5)]']: shadow === 'hard',
      ['shadow-[1rem_1rem_0_0_rgba(0,0,0,0.5)] border-r-4 border-b-4 border-transparent']:
        shadow === 'hard-detached',
    }),
    'box-content',
    className
  );
}

function srcWithCustomImgix(src?: string, customData?): string | null {
  if (!src) return null;

  const params = omitBy(
    {
      fit: 'crop',
      crop: 'focalpoint',
      auto: 'compress,format',
      ...(customData || {}),
    },
    isUndefined
  );

  return `${src}${src.includes('?') ? '&' : '?'}${new URLSearchParams(params).toString()}`;
}

export function dataWithCustomImgix({ responsiveImage, customData }: Media): ResponsiveImageType {
  return {
    ...responsiveImage,
    width: customData?.w || responsiveImage.width,
    height: customData?.h || responsiveImage.height,
    src: srcWithCustomImgix(responsiveImage.src, customData),
    srcSet: responsiveImage.srcSet?.replace(/http[^\s]+/g, (src) =>
      srcWithCustomImgix(src, customData)
    ),
    webpSrcSet: responsiveImage.webpSrcSet?.replace(/http[^\s]+/g, (src) =>
      srcWithCustomImgix(src, customData)
    ),
  };
}

function MediaBlock({ media, className }: MediaBlockProps) {
  if (media.responsiveImage) {
    return (
      <Image
        className={imageClassName({ media, className })}
        data={dataWithCustomImgix(media)}
        objectFit="cover"
      />
    );
  } else if (media.video) {
    return (
      <div className={className}>
        <ReactPlayer controls height="auto" url={media.video.streamingUrl} width="100%" />
      </div>
    );
  } else {
    return null;
  }
}

export default MediaBlock;
