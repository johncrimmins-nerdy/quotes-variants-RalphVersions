import { render } from '@testing-library/react';
import { notFound } from 'next/navigation';
import nmePageFetch from '../nme-page-fetch';
import Page from './page';

jest.mock('../nme-page-fetch', () =>
  jest.fn(async () => ({
    nmePage: {
      body: [],
      seoMetadata: {
        description: 'Page description',
        title: 'Page title',
      },
    },
  }))
);

jest.mock('../components/nsp-body', () => 'vt-nsp-body');
jest.mock('next/navigation', () => ({
  notFound: jest.fn(),
}));

jest.mock('next/headers', () => ({
  headers: jest.fn(() => new Headers()),
}));

describe('<Page />', () => {
  it('fetches data and renders', async () => {
    render(await Page());
    expect(nmePageFetch).toHaveBeenCalled();
    expect(document.querySelector('vt-nsp-body')).toBeInTheDocument();
  });

  it('returns notFound if no content', async () => {
    (nmePageFetch as jest.Mock).mockResolvedValueOnce(null);
    await Page();
    expect(notFound).toHaveBeenCalled();
  });
});
