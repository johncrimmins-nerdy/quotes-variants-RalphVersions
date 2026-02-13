import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import fetchRootPages from './fetch-root-pages';

jest.mock('@nrdy-marketing-engine/organic/app/nme-page-fetch');
const nmePageFetchMock = nmePageFetch as jest.MockedFunction<typeof nmePageFetch>;

describe('fetchRootPages', () => {
  it('calls fetchNspData with the correct arguments', async () => {
    await fetchRootPages();

    expect(nmePageFetchMock).toHaveBeenCalledWith({
      queries: [{ allPages: true, model: 'hotmath_pages_root' }],
      modelSlugTuple: [],
    });
  });
});
