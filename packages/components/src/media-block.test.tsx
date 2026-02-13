import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import MediaBlock, { dataWithCustomImgix } from './media-block';

jest.mock('react-datocms/image', () => ({
  Image: function Image({ data }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt="test" src={data.src} />;
  },
}));

jest.mock('next/dynamic', () => {
  return {
    __esModule: true,
    default: () => 'video',
  };
});

describe('MediaBlock Component', () => {
  it('renders images and videos', async () => {
    const imageMedia = {
      responsiveImage: {
        width: 400,
        height: 400,
        src: 'http://www.example.com/path/to/image',
        aspectRatio: 1,
      },
    };

    const videoMedia = {
      video: { streamingUrl: 'http://www.example.com/path/to/video' },
    };

    const imageContainer = render(<MediaBlock media={imageMedia} />).container;
    const videoContainer = render(<MediaBlock media={videoMedia} />).container;

    expect(videoContainer.querySelectorAll('video').length).toEqual(1);

    expect(
      imageContainer.querySelectorAll(
        'img[src="http://www.example.com/path/to/image?fit=crop&crop=focalpoint&auto=compress%2Cformat"]'
      ).length
    ).toEqual(1);
  });

  it('appends imgix params and styles', async () => {
    const media = {
      responsiveImage: {
        width: 400,
        height: 400,
        src: 'http://www.example.com/path/to/image',
        srcSet:
          'http://www.example.com/path/to/image?dp=1 1x, http://www.example.com/path/to/image?dp=2 2x',
        aspectRatio: 1,
      },
      customData: {
        w: 300,
        h: 300,
        bri: 10,
        shape: 's',
      },
    };

    const { container } = render(<MediaBlock media={media} />);

    expect(container.querySelector('img').src).toEqual(
      'http://www.example.com/path/to/image?fit=crop&crop=focalpoint&auto=compress%2Cformat&w=300&h=300&bri=10&shape=s'
    );
    expect(container.className).toEqual('');
  });

  it('if given no image or video, renders nothing', async () => {
    const { container } = render(<MediaBlock media={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('dataWithCustomImgix', () => {
  let expectedBaseSrc = 'http://www.example.com/path/to/image';
  let expectedBaseWebpSrc = 'http://www.webpexample.com/path/to/image';
  let media = {
    responsiveImage: {
      src: expectedBaseSrc,
      srcSet: `${expectedBaseSrc}?dp=1 1x, ${expectedBaseSrc}?dp=2 2x`,
      aspectRatio: 1,
      webpSrcSet: `${expectedBaseWebpSrc}?dp=1 1x, ${expectedBaseWebpSrc}?dp=2 2x`,
      width: undefined,
      height: undefined,
    },
    customData: {
      bri: 10,
      shape: 's',
      w: undefined,
      h: undefined,
    },
  };
  const defaultParams = 'fit=crop&crop=focalpoint&auto=compress%2Cformat&bri=10&shape=s';

  describe('with responsive image width & height values', () => {
    it('uses responsive image dimensions', () => {
      media = {
        ...media,
        responsiveImage: {
          ...media.responsiveImage,
          width: 400,
          height: 400,
        },
      };

      expect(dataWithCustomImgix(media)).toEqual({
        aspectRatio: 1,
        height: 400,
        src: `${expectedBaseSrc}?${defaultParams}`,
        srcSet: `${expectedBaseSrc}?dp=1&${defaultParams} 1x, ${expectedBaseSrc}?dp=2&${defaultParams} 2x`,
        webpSrcSet: `${expectedBaseWebpSrc}?dp=1&${defaultParams} 1x, ${expectedBaseWebpSrc}?dp=2&${defaultParams} 2x`,
        width: 400,
      });
    });
  });

  describe('with customData image width & height values', () => {
    it('uses custom data dimensions', () => {
      media = {
        responsiveImage: { ...media.responsiveImage },
        customData: { bri: 10, shape: 's', w: 300, h: 300 },
      };

      expect(dataWithCustomImgix(media)).toEqual({
        aspectRatio: 1,
        height: 300,
        src: `${expectedBaseSrc}?${defaultParams}&w=300&h=300`,
        srcSet: `${expectedBaseSrc}?dp=1&${defaultParams}&w=300&h=300 1x, ${expectedBaseSrc}?dp=2&${defaultParams}&w=300&h=300 2x`,
        webpSrcSet: `${expectedBaseWebpSrc}?dp=1&${defaultParams}&w=300&h=300 1x, ${expectedBaseWebpSrc}?dp=2&${defaultParams}&w=300&h=300 2x`,
        width: 300,
      });
    });
  });

  describe('when both responsive image & cusotmData have dimension values', () => {
    it('gives precedence to custom data', () => {
      media = {
        responsiveImage: {
          ...media.responsiveImage,
          width: 400,
          height: 400,
        },
        customData: {
          ...media.customData,
          w: 300,
          h: 300,
        },
      };

      expect(dataWithCustomImgix(media)).toEqual({
        aspectRatio: 1,
        height: 300,
        src: `${expectedBaseSrc}?${defaultParams}&w=300&h=300`,
        srcSet: `${expectedBaseSrc}?dp=1&${defaultParams}&w=300&h=300 1x, ${expectedBaseSrc}?dp=2&${defaultParams}&w=300&h=300 2x`,
        webpSrcSet: `${expectedBaseWebpSrc}?dp=1&${defaultParams}&w=300&h=300 1x, ${expectedBaseWebpSrc}?dp=2&${defaultParams}&w=300&h=300 2x`,
        width: 300,
      });
    });
  });
});
