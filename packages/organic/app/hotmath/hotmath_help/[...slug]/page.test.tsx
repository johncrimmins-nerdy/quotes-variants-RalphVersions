import { generateHotmathMetadata } from '@nrdy-marketing-engine/hotmath/src/hotmath-help-page';
import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import { render } from '@testing-library/react';
import { notFound } from 'next/navigation';
import Page, { generateMetadata } from './page';

jest.mock('@nrdy-marketing-engine/organic/app/nme-page-fetch', () => ({
  __esModule: true,
  default: jest.fn(async () =>
    Promise.resolve({
      hotmathPage: {
        body: [{ __typename: 'CtaBannerRecord' }, { __typename: 'HtmlContainerRecord' }],
        seoMetadata: {
          title: 'Hotmath',
        },
      },
    })
  ),
  lightweightNmePageFetch: jest.fn(() => Promise.resolve('')),
}));

jest.mock('@nrdy-marketing-engine/hotmath/src/hotmath-help-page', () => ({
  __esModule: true,
  default: 'vt-hotmath-help-page',
  generateHotmathMetadata: jest.fn().mockResolvedValue({}),
}));

jest.mock('next/navigation');

jest.mock('@nrdy-marketing-engine/internal-links/src/fetch-link-blocks', () => () => []);

jest.mock('next/headers', () => ({
  headers: jest.fn(() => new Headers()),
}));

describe('<Page />', () => {
  it('renders', async () => {
    render(await Page());
    expect(document.querySelector('vt-hotmath-help-page')).toBeInTheDocument();
    expect(notFound).not.toHaveBeenCalled();
  });

  it('returns a 404 if no page fetched', async () => {
    (nmePageFetch as jest.Mock).mockResolvedValue(() => {});
    render(await Page());
    expect(notFound).toHaveBeenCalled();
  });
});

describe('generateMetadata', () => {
  it('returns metadata', async () => {
    const metadata = await generateMetadata();
    expect(metadata).toEqual({});
    expect(generateHotmathMetadata).toHaveBeenCalled();
  });
});
