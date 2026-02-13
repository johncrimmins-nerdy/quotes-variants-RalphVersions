import { render } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import HotmathIndexPage from './hotmath-index-page';
import { headers } from 'next/headers';

jest.mock('next/headers', () => ({ headers: jest.fn(() => new Headers()) }));

jest.mock('@nrdy-marketing-engine/dropdown-menu/src/use-blade-level-positioning', () => jest.fn());
jest.mock(
  './help-pages-index',
  () =>
    function HPI() {
      return <div data-testid="help-pages-index" />;
    }
);

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

jest.mock('@nrdy-marketing-engine/footer', () => ({
  SimpleFooter: () => 'vt-simple-footer',
  SeoFooter: () => 'vt-seo-footer',
}));

jest.mock('@nrdy-marketing-engine/navbar', () => ({
  Navbar: () => 'vt-navbar',
}));

describe('HotmathIndexPage', () => {
  it('renders the Hotmath Index Page', async () => {
    const { findByTestId } = render(<HotmathIndexPage helpPages={[]} />);
    await act(async () => expect(await findByTestId('help-pages-index')).toBeInTheDocument());
  });
});
