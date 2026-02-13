import fetchNspData from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import fetchAllPages from './fetch-all-pages';

jest.mock('@nrdy-marketing-engine/nsp/src/fetch-nsp-data', () =>
  jest.fn(() => Promise.resolve({}))
);

const fetchNspDataMock = fetchNspData as jest.MockedFunction<typeof fetchNspData>;

describe('fetchAllPages', () => {
  it('calls fetchNspData with the correct arguments', async () => {
    await fetchAllPages();

    expect(fetchNspDataMock).toHaveBeenCalledWith({
      model: 'hotmath_pages',
      allPages: true,
    });
  });
});
