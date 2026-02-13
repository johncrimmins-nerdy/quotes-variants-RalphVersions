import { createId } from '@nrdy-marketing-engine/create-id';
import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { screens } from '@nrdy-marketing-engine/theming';
import { useMediaQuery } from '@nrdy-marketing-engine/use-media-query';
import '@testing-library/jest-dom';
import { queryAllByText, queryByTestId, render } from '@testing-library/react';
import CardView from '.';

jest.mock('@nrdy-marketing-engine/create-id');
jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

const mediaQuerySpy = useMediaQuery as jest.MockedFunction<typeof useMediaQuery>;
const createIdSpy = createId as jest.MockedFunction<typeof createId>;

describe('CardView', () => {
  it('renders each card given', () => {
    createIdSpy
      .mockReturnValueOnce('button-1')
      .mockReturnValueOnce('button-2')
      .mockReturnValueOnce('button-3');

    const content = buildSimpleStructuredText('Example');

    const items = [
      { _modelApiKey: 'button_card', content, href: '/' },
      { _modelApiKey: 'button_card', content, href: '/' },
      { _modelApiKey: 'button_card', content, href: '/' },
    ];

    const { container } = render(<CardView items={items} />);
    expect(queryAllByText(container, 'Example').length).toEqual(items.length);
  });

  it('renders with no cards', () => {
    const { container } = render(<CardView items={[]} />);
    expect(container.firstChild).toBeDefined();
    expect(container.querySelectorAll('vt-button-card').length).toEqual(0);
  });

  it('renders grid', () => {
    const { container } = render(
      <CardView
        desktopColumns={3}
        desktopView="grid"
        items={[]}
        mobileColumns={3}
        tabletColumns={2}
      />
    );
    expect(container.firstChild).toBeDefined();
    expect(container.querySelectorAll('.container-xl.grid').length).toEqual(1);
    expect(queryByTestId(container, 'dynamic')).not.toBeInTheDocument();
  });

  it('renders carousel dynamically', () => {
    // mobile
    mediaQuerySpy.mockReturnValue([false]);
    let container = render(<CardView items={[]} mobileView="carousel" />).container;
    expect(container.firstChild).toBeDefined();
    expect(container.querySelectorAll('.container-xl.grid').length).toEqual(0);

    // tablet
    mediaQuerySpy.mockImplementation((breakPoint) => [breakPoint == screens.md]);
    container = render(<CardView items={[]} tabletView="carousel" />).container;
    expect(container.firstChild).toBeDefined();
    expect(container.querySelectorAll('.container-xl.grid').length).toEqual(0);

    // desktop
    mediaQuerySpy.mockImplementation((breakPoint) => [breakPoint == screens.lg]);
    container = render(<CardView desktopView="carousel" items={[]} />).container;
    expect(container.firstChild).toBeDefined();
    expect(container.querySelectorAll('.container-xl.grid').length).toEqual(0);
  });
});
