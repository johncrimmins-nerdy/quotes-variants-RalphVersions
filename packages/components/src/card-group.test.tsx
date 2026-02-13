import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import CardGroup from './card-group';

jest.mock('./card', () => 'vt-card');

describe('Card Group Component', () => {
  it('should render with no cards', async () => {
    const { container } = render(
      <CardGroup
        cardItems={[
          { imgSrc: '/', details: '', eyebrow: '', headline: '', linkHref: '', linkText: '' },
        ]}
      />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render with card', async () => {
    const { container } = render(
      <CardGroup
        cardItems={[
          { imgSrc: '/', details: '', eyebrow: '', headline: '', linkHref: '', linkText: '' },
        ]}
      />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('vt-card').length).toEqual(1);
  });

  it('should render as grid and cards spanning in 3 columns for desktop and 4 columns for other resolutions', async () => {
    const { container } = render(
      <CardGroup
        cardItems={[
          { imgSrc: '/', details: '', eyebrow: '', headline: '', linkHref: '', linkText: '' },
        ]}
      />
    );

    expect(container.children[0].classList.contains('grid')).toBe(true);
    expect(container.children[0].className.indexOf('grid-flow-row pb-12')).toEqual(0);
    expect(container.querySelector('vt-card')).toHaveAttribute(
      'classname',
      'col-span-4 xl:col-span-3'
    );
  });

  it('returns nothing if no items', async () => {
    const { container } = render(<CardGroup />);
    expect(container.children.length).toEqual(0);
  });
});
