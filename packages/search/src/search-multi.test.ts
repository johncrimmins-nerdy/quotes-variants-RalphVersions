import SearchItems from './search-items';
import SearchMulti from './search-multi';
import SearchSubjects from './search-subjects';

describe('SearchMulti', () => {
  it('has items and subjects search', () => {
    const multi = new SearchMulti();
    expect(multi.searchItems).toBeInstanceOf(SearchItems);
    expect(multi.searchSubjects).toBeInstanceOf(SearchSubjects);
  });

  it('has items and subjects search with itemsEngine and apiHost', () => {
    const multi = new SearchMulti({ itemsEngine: 'mockItemsEngine', apiHost: 'mockApiHost' });
    expect(multi.searchItems).toBeInstanceOf(SearchItems);
    expect(multi.searchSubjects).toBeInstanceOf(SearchSubjects);
  });

  describe('search', () => {
    const multi = new SearchMulti();

    beforeEach(() => {
      jest.spyOn(multi.searchSubjects, 'search');
      jest.spyOn(multi.searchItems, 'search');
    });

    it('performs async search of both and waits for both to resolve', async () => {
      multi.searchSubjects.search.mockReturnValueOnce(Promise.resolve(['a']));
      multi.searchItems.search.mockReturnValueOnce(Promise.resolve(['b']));

      await multi.search('hello');
      expect(multi.searchSubjects.search).toBeCalledWith('hello');
      expect(multi.searchItems.search).toBeCalledWith('hello');
    });

    it('returns empty array for no results', async () => {
      multi.searchSubjects.search.mockReturnValueOnce(Promise.resolve([]));
      multi.searchItems.search.mockReturnValueOnce(Promise.resolve([]));

      const results = await multi.search('hello');
      expect(results).toEqual([]);
    });

    it('returns regular list when one group is empty', async () => {
      multi.searchSubjects.search.mockReturnValueOnce(Promise.resolve([]));
      multi.searchItems.search.mockReturnValueOnce(
        Promise.resolve([{ type: 'item' }, { type: 'item' }])
      );

      const results = await multi.search('hello');
      expect(results).toEqual([
        { type: 'header', text: 'Results in classes' },
        { type: 'item' },
        { type: 'item' },
      ]);
    });

    it('returns regular list when a group has only one item', async () => {
      multi.searchSubjects.search.mockReturnValueOnce(Promise.resolve([{ type: 'search' }]));
      multi.searchItems.search.mockReturnValueOnce(
        Promise.resolve([{ type: 'item' }, { type: 'item' }])
      );

      const results = await multi.search('hello');
      expect(results).toEqual([
        { type: 'header', text: 'Results in tutoring' },
        { type: 'search' },
        { type: 'header', text: 'Results in classes' },
        { type: 'item' },
        { type: 'item' },
      ]);
    });

    it('returns regular list when groups have items', async () => {
      multi.searchSubjects.search.mockReturnValueOnce(
        Promise.resolve([
          { type: 'search', text: '1' },
          { type: 'search', text: '2' },
          { type: 'search', text: '3' },
        ])
      );
      multi.searchItems.search.mockReturnValueOnce(
        Promise.resolve([
          { type: 'item', text: 'A' },
          { type: 'item', text: 'B' },
          { type: 'item', text: 'C' },
        ])
      );

      const results = await multi.search('hello');
      expect(results).toEqual([
        { type: 'header', text: 'Results in tutoring' },
        { type: 'search', text: '1' },
        { type: 'search', text: '2' },
        { type: 'search', text: '3' },
        { type: 'header', text: 'Results in classes' },
        { type: 'item', text: 'A' },
        { type: 'item', text: 'B' },
        { type: 'item', text: 'C' },
      ]);
    });

    it('returns `+X more` when a group has more than 5 items', async () => {
      multi.searchSubjects.search.mockReturnValueOnce(
        Promise.resolve([
          { type: 'search', text: '1' },
          { type: 'search', text: '2' },
          { type: 'search', text: '3' },
        ])
      );
      multi.searchItems.search.mockReturnValueOnce(
        Promise.resolve([
          { type: 'item', text: 'A' },
          { type: 'item', text: 'B' },
          { type: 'item', text: 'C' },
          { type: 'item', text: 'D' },
          { type: 'item', text: 'E' },
          { type: 'item', text: 'F' },
          { type: 'item', text: 'G' },
          { type: 'item', text: 'H' },
        ])
      );

      const results = await multi.search('hello');
      expect(results).toEqual([
        { type: 'header', text: 'Results in tutoring' },
        { type: 'search', text: '1' },
        { type: 'search', text: '2' },
        { type: 'search', text: '3' },
        { type: 'header', text: 'Results in classes' },
        { type: 'item', text: 'A' },
        { type: 'item', text: 'B' },
        { type: 'item', text: 'C' },
        { type: 'item', text: 'D' },
        { type: 'item', text: 'E' },
        { type: 'more', text: '+3 more', href: '/classes/search?q=hello' },
      ]);
    });
  });
});
