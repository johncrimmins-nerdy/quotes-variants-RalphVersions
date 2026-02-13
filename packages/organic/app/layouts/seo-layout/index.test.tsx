import { render, screen } from '@testing-library/react';
import SeoLayout from '.';

jest.mock('@nrdy-marketing-engine/navbar/src/navbar', () => 'vt-navbar');
jest.mock('@nrdy-marketing-engine/footer/src/seo-footer-wrapper', () => 'vt-seo-footer-wrapper');
jest.mock('../../components/organic-header', () => 'vt-organic-header');
const mockUserLoggedIn = jest.fn();
jest.mock('../../helpers/user-context-fetch', () => {
  return jest.fn().mockImplementation(() => ({
    isLoggedIn: mockUserLoggedIn,
  }));
});

describe('OrganicLayout', () => {
  it('should render', () => {
    mockUserLoggedIn.mockReturnValue(false);
    const { container } = render(<SeoLayout>children</SeoLayout>);
    expect(screen.getByText('children')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('should render if user is logged in', () => {
    mockUserLoggedIn.mockReturnValue(true);
    const { container } = render(<SeoLayout>children</SeoLayout>);
    expect(screen.getByText('children')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
