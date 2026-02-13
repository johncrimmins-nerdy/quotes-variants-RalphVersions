import { render } from '@testing-library/react';
import NspImage, { imgixSrc } from './nsp-image';

jest.mock('next/image', () => 'vt-image');

describe('NspImage', () => {
  it('renders', async () => {
    const image = {
      url: 'https://www.example.com/path/to/image.jpg',
      width: 100,
      height: 200,
    };

    render(<NspImage {...image} />);
  });

  it('renders with image', async () => {
    const image = {
      url: 'https://www.example.com/path/to/image.jpg',
      width: 100,
      height: 200,
    };

    const { container } = render(<NspImage {...image} />);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('vt-image').length).toEqual(1);
  });
});

describe('imgixSrc', () => {
  it('merges customData, defaults and image data to build imgix src', () => {
    const image = {
      url: 'https://llt.imgix.net/v1/path/to/image.jpg',
      width: 100,
      height: 200,
      alt: 'Image',
      customData: {
        w: 40,
        h: 80,
        fit: 'stretch',
      },
      focalPoint: {
        x: 0.5,
        y: 0.5,
      },
    };

    expect(imgixSrc(image)).toEqual(
      'https://llt.imgix.net/v1/path/to/image.jpg?fit=stretch&crop=focalpoint&fp-x=0.5&fp-y=0.5&w=40&h=80'
    );
  });
});
