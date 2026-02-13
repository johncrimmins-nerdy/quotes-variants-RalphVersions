import { render, screen } from '@testing-library/react';
import CallNowLayout from '.';

const mockUserLoggedIn = jest.fn();
jest.mock('../../components/call-now-banner', () => 'vt-call-now-banner');
jest.mock('../../components/organic-header', () => 'vt-organic-header');

jest.mock('next/headers', () => ({
  cookies: () => ({ get: () => '01234' }),
  headers: jest.fn(() => new Headers()),
}));

jest.mock('../../nme-page-fetch', () =>
  jest.fn(async () =>
    Promise.resolve({
      nmePage: {
        body: [],
        seoMetadata: {
          description: 'Tutoring',
          title: 'Calculus Tutors',
        },
      },
    })
  )
);

jest.mock('@nrdy-marketing-engine/navbar/src/navbar', () => 'vt-navbar');
jest.mock('./lazy-dynamic-seo-footer', () => 'vt-seo-footer');
jest.mock('../../helpers/user-context-fetch', () => {
  return jest.fn().mockImplementation(() => ({
    isLoggedIn: mockUserLoggedIn,
  }));
});

describe('<CallNowLayout />', () => {
  it('renders', () => {
    mockUserLoggedIn.mockReturnValue(false);
    const { container } = render(<CallNowLayout>children</CallNowLayout>);
    expect(screen.getByText('children')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('renders if user is logged in', () => {
    mockUserLoggedIn.mockReturnValue(true);
    const { container } = render(<CallNowLayout>children</CallNowLayout>);
    expect(screen.getByText('children')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
