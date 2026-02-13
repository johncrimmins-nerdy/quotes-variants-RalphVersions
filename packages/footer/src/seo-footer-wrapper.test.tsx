import { render } from '@testing-library/react';
import SeoFooterWrapper from './seo-footer-wrapper';

jest.mock('next/headers', () => ({
  cookies: () => ({ get: () => '01234' }),
  headers: jest.fn(() => new Headers()),
}));

describe('SeoFooterWrapper', () => {
  it('renders', async () => {
    render(await SeoFooterWrapper({}));
    expect(document.querySelector('footer')).toBeInTheDocument();
  });
});
