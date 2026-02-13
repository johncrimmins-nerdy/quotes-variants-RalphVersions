import { CarouselItemSearch } from '@nrdy-marketing-engine/card-view/src/types/carousel-container';
import { NonAbortableItemSearch } from '@nrdy-marketing-engine/search/src/item-search';
import itemSearchFetcher from '.';

jest.mock('@nrdy-marketing-engine/search/src/item-search');
const ItemSearchMock = NonAbortableItemSearch as jest.Mock;

describe('courseSearchFetcher', () => {
  const search: CarouselItemSearch = {
    __typename: 'ItemSearchRecord',
    atoms: [],
    businessUnits: ['VSD'],
    filters: { foo: 'bar' },
    grades: [],
    parentTags: ['test'],
    productType: 'small_group',
    query: 'test',
    size: 10,
    subjects: [],
  };

  it('calls ItemSearch with the correct params', async () => {
    const itemSearch = jest.fn();
    ItemSearchMock.mockReturnValueOnce({ search: itemSearch });

    await itemSearchFetcher(search);
    expect(itemSearch).toHaveBeenCalledWith('test', {
      filters: {
        all: [
          { business_units: ['VSD'] },
          { product_type: 'small_group' },
          { parent_tags: ['test'] },
          { foo: 'bar' },
        ],
      },
      page: { current: 1, size: 10 },
    });
  });

  it('returns the result of ItemSearch', async () => {
    const itemSearch = jest.fn().mockResolvedValueOnce({ rawResults: 'result' });
    ItemSearchMock.mockReturnValueOnce({ search: itemSearch });

    await expect(itemSearchFetcher(search)).resolves.toEqual('result');
  });

  it('catches and logs errors', async () => {
    const error = new Error('error');
    window['newrelic'] = { noticeError: jest.fn() };
    const itemSearch = jest.fn().mockRejectedValueOnce(error);
    ItemSearchMock.mockReturnValueOnce({ search: itemSearch });

    await itemSearchFetcher(search);
    expect(window['newrelic'].noticeError).toHaveBeenCalledWith(error);
  });
});
