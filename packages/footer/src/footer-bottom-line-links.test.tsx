import { render } from '@testing-library/react';
import FooterBottomLineLinks from './footer-bottom-line-links';

describe('FooterBottomLineLinks', () => {
  it('renders all the expected footer links for default /us', () => {
    const { container } = render(<FooterBottomLineLinks />);

    expect(container.innerHTML).toContain('/privacy');
    expect(container.innerHTML).toContain('/guarantee');
    expect(container.innerHTML).toContain('/terms-of-use');
    expect(container.innerHTML).toContain('https://www.nerdy.com/');
    expect(container.innerHTML).toContain('/sitemap');
    expect(container.innerHTML).toContain('/accessibility');
    expect(container.innerHTML).toContain('/login');
  });

  it('renders all the expected footer links for /ca', () => {
    const { container } = render(<FooterBottomLineLinks intlFooter={true} locale="/ca" />);

    expect(container.innerHTML).toContain('/ca/privacy');
    expect(container.innerHTML).toContain('/ca/guarantee');
    expect(container.innerHTML).toContain('/ca/terms-of-use');
    expect(container.innerHTML).toContain('https://www.nerdy.com/');
    expect(container.innerHTML).toContain('/sitemap');
    expect(container.innerHTML).toContain('/accessibility');
    expect(container.innerHTML).toContain('/login');
  });

  it('renders all the expected footer links for /gb', () => {
    const { container } = render(<FooterBottomLineLinks intlFooter={true} locale="/gb" />);

    expect(container.innerHTML).toContain('/gb/privacy');
    expect(container.innerHTML).toContain('/gb/guarantee');
    expect(container.innerHTML).toContain('/gb/terms-of-use');
    expect(container.innerHTML).toContain('https://www.nerdy.com/');
    expect(container.innerHTML).toContain('/sitemap');
    expect(container.innerHTML).toContain('/accessibility');
    expect(container.innerHTML).toContain('/login');
  });
});
