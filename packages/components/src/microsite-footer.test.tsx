import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import MicrositeFooter, { DarkMicrositeFooter } from './microsite-footer';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

describe('MicrositeFooter', () => {
  const columns = [
    {
      heading: 'Heading 1',
      content: [{ text: 'Link 1', href: '/link1' }],
    },
    {
      heading: 'Heading 2',
      content: [{ text: 'Link 2', href: '/link2' }],
    },
  ];

  it('it defaults to rendering LightMicrositeFooter', async () => {
    const { container } = render(<MicrositeFooter columns={columns} />);
    expect(container).toMatchSnapshot();
  });

  it('can render a DarkMicrositeFooter', async () => {
    const { container } = render(<DarkMicrositeFooter columns={columns} />);
    expect(container).toMatchSnapshot();
  });
});
