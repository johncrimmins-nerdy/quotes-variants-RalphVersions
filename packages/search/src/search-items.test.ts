import CourseSearch from './course-search';
import SearchItems from './search-items';

const nowAsISOString = () => new Date(new Date().setHours(0, 0, 0, 0)).toISOString();

describe('SearchItems', () => {
  const instance = new SearchItems({
    filters: {
      foo: 'bar',
      two: ['bar', 'baz'],
    },
  });

  it('combines filters', () => {
    expect(instance.filters).toEqual({
      all: [
        { business_units: ['VSD', 'Camps', 'Courses'] },
        { start_dates: { gte: nowAsISOString() } },
        { foo: 'bar' },
        { two: ['bar', 'baz'] },
      ],
      none: { exists: { field: 'topic_ids' } },
    });
  });

  it('has a courseSearch', () => {
    expect(instance.courseSearch).toBeInstanceOf(CourseSearch);
  });

  describe('search', () => {
    it('searches the CourseSearch', async () => {
      jest.spyOn(instance.courseSearch.client, 'search').mockImplementation((query) =>
        Promise.resolve({
          rawResults: [
            {
              title: query,
              details_page: '/bar',
              business_units: [],
            },
          ],
        })
      );

      const results = await instance.search('stuff');
      expect(instance.courseSearch.client.search).toBeCalled();
      expect(results).toEqual([
        {
          type: 'item',
          text: 'stuff',
          href: '/bar',
        },
      ]);
    });

    it('searches the CourseSearch when catalog type is catalog-topics-v1', async () => {
      jest.spyOn(instance.courseSearch.client, 'search').mockImplementation((query) =>
        Promise.resolve({
          rawResults: [
            {
              catalog_type: 'catalog-topics-v1',
              title_markdown: query,
              topic_page: '/bar',
            },
          ],
        })
      );

      const results = await instance.search('stuff');
      expect(instance.courseSearch.client.search).toBeCalled();
      expect(results).toEqual([
        {
          type: 'topic',
          text: 'stuff',
          href: '/bar',
        },
      ]);
    });

    it('formats celebrity titles', async () => {
      jest.spyOn(instance.courseSearch.client, 'search').mockImplementation((query) =>
        Promise.resolve({
          rawResults: [
            {
              title: query,
              details_page: '/bar',
              business_units: ['Celebrity'],
              instructor_names: ['Larry', 'Curly', 'Moe'],
            },
          ],
        })
      );

      const results = await instance.search('Funny stuff');
      expect(instance.courseSearch.client.search).toBeCalled();
      expect(results).toEqual([
        {
          type: 'item',
          text: 'Larry, Curly, Moe - Funny stuff',
          href: '/bar',
        },
      ]);
    });
  });
});
