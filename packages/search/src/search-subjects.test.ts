import fetch from 'jest-fetch-mock';
import SearchSubjects from './search-subjects';

describe('SearchSubjects', () => {
  const instance = new SearchSubjects({ apiHost: 'https://api.vt.dev' });

  describe('search', () => {
    it('searches using fetch and returns mapped results', async () => {
      fetch.mockResponse(
        JSON.stringify([
          { id: null, short_name: 'algebra', display_name: 'Algebra' },
          { id: null, short_name: 'algebra_2', display_name: 'Algebra 2' },
        ])
      );

      const results = await instance.search('testing');
      expect(fetch.mock.calls[0][0]).toEqual(
        'https://api.vt.dev/vtwa/v1/subjects/lookup?query=testing'
      );
      expect(results).toEqual([
        {
          type: 'subject',
          text: 'Algebra',
          href: '/algebra-tutors',
        },
        {
          type: 'subject',
          text: 'Algebra 2',
          href: '/algebra_2-tutors',
        },
      ]);
    });
  });

  describe('resetAbortController', () => {
    it('aborts the AbortController and makes a new one', () => {
      // makes a new AbortController if one does not exist
      instance.resetAbortController();
      expect(instance.abortController).toBeInstanceOf(AbortController);

      // calls abort on the old one
      const abortController = instance.abortController;
      jest.spyOn(abortController, 'abort');
      instance.resetAbortController();
      expect(abortController.abort).toBeCalled();

      // makes a new AbortController
      expect(abortController).not.toEqual(instance.abortController);
    });
  });
});
