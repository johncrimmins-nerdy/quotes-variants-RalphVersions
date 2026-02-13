import Filters from '../fixtures/item-search/filters.json';
import Payload from '../fixtures/item-search/search_payload.json';
import ElasticSearchFiltersFactory from './elastic-search-filters-factory';

describe('ElasticSearchFiltersFactory', () => {
  it('returns with updated filters sorted', () => {
    const filtersFactory = new ElasticSearchFiltersFactory([]);
    expect(filtersFactory.toJSON()).toEqual(JSON.stringify([]));
  });

  it('returns sorted updated filters with dates adjusted', () => {
    const filtersFactory = new ElasticSearchFiltersFactory(Filters);
    expect(filtersFactory.toJSON()).toEqual(JSON.stringify([Payload]));
  });
});
