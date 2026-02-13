import fetchLocale from '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-locale';
import fetchSubject from '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-subject';
import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import fetchPageData from '.';

jest.mock('next/headers', () => ({
  headers: () => ({
    get: jest.fn(),
  }),
}));
jest.mock(
  '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-locale',
  () => jest.fn(() => Promise.resolve({}))
);
jest.mock(
  '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-subject',
  () => jest.fn(() => Promise.resolve({}))
);
jest.mock('@nrdy-marketing-engine/organic/app/nme-page-fetch', () =>
  jest.fn(() => Promise.resolve({}))
);

describe('fetchPageData', () => {
  it('calls fetchSubject, fetchLocale, nmePageFetch', async () => {
    await fetchPageData();
    expect(fetchSubject).toHaveBeenCalled();
    expect(fetchLocale).toHaveBeenCalled();
    expect(nmePageFetch).toHaveBeenCalled();
  });

  it('catches errors from nmePageFetch', async () => {
    (nmePageFetch as jest.Mock).mockRejectedValueOnce(new Error('mock error'));
    const result = await fetchPageData();
    expect(result.ppcPageNmeData).toEqual({});
  });

  it('returns a promised object', async () => {
    const result = await fetchPageData();
    expect(Object.keys(result)).toEqual(['localeData', 'ppcPageNmeData', 'subjectData']);
  });
});
