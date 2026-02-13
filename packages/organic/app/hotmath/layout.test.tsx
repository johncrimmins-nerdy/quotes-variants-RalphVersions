import { render, screen } from '@testing-library/react';
import Layout from './layout';

const mockUserLoggedIn = jest.fn();

jest.mock('@nrdy-marketing-engine/internal-links/src/fetch-link-blocks', () =>
  jest.fn().mockResolvedValue({})
);

jest.mock('../components/organic-header', () => 'vt-organic-header');
jest.mock('@nrdy-marketing-engine/footer/src/seo-footer-wrapper', () => 'vt-seo-footer-wrapper');

jest.mock('next/headers', () => ({ headers: jest.fn(() => new Headers()) }));
jest.mock('../helpers/user-context-fetch', () => {
  return jest.fn().mockImplementation(() => ({
    isLoggedIn: mockUserLoggedIn,
  }));
});

describe('<Layout />', () => {
  it('renders', () => {
    mockUserLoggedIn.mockReturnValue(false);
    render(<Layout>Content</Layout>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders when user is logged in', () => {
    mockUserLoggedIn.mockReturnValue(true);
    render(<Layout>Content</Layout>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});
