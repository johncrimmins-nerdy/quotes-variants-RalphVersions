/* eslint-disable react/display-name */

import { render, screen, waitFor } from '@testing-library/react';
import LazyDynamicSeoFooter from './lazy-dynamic-seo-footer';

function WithChildren(text) {
  return ({ children }) => (
    <>
      {text}
      <div>{children}</div>
    </>
  );
}

jest.mock('@nrdy-marketing-engine/footer/src/seo-footer', () => () => <div>Footer</div>);
jest.mock('@nrdy-marketing-engine/lazy/src/lazy-section', () => WithChildren('Lazy Section'));

describe('<LazyDynamicSeoFooter />', () => {
  it('renders the lazy dynamic seo footer', async () => {
    render(<LazyDynamicSeoFooter />);

    await waitFor(() => {
      expect(screen.getByText(/Lazy Section/i)).toBeInTheDocument();
      expect(screen.getByText('Footer')).toBeInTheDocument();
    });
  });
});
