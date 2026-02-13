import { render, screen, waitFor } from '@testing-library/react';
import { mockPageData } from '../__fixtures__/ppc-pages';
import fetchPageData from '../helpers/fetch-page-data';
import Page from './page';

jest.mock('../helpers/fetch-page-data');

jest.mock('next/headers', () => ({
  cookies: () => ({ get: () => '01234' }),
  headers: jest.fn(() => new Headers()),
}));

const mockFetchPageData = fetchPageData as jest.MockedFunction<typeof fetchPageData>;

jest.mock('../../nme-page-fetch', () =>
  jest.fn(async () =>
    Promise.resolve({
      nmePage: {
        body: [],
        seoMetadata: {
          description:
            'Rating: 4.9/5.0. Varsity Tutors seamlessly connects experts and learners in any subject, anywhere, anytime. Access 1,000+ subjects and 40,000 experts today.',
          title: 'Top-Rated Tutors',
        },
      },
    })
  )
);

describe('<Page />', () => {
  it('fetches data and renders', async () => {
    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
    });
    render(await Page());
    await waitFor(() => expect(mockFetchPageData).toHaveBeenCalled());
    expect(
      screen.getByText(
        'Private tutoring, group lessons, and self-study options allow you to learn the way that suits you best.'
      )
    ).toBeInTheDocument();
    expect(screen.getByText('Expand to Read More')).toBeInTheDocument();
  });
});
