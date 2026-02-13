import CourseSearch from './course-search';

const data = { rawResults: [], rawInfo: 'mockRawInfo' };
jest.mock('./item-search', () =>
  jest.fn().mockReturnValue({ search: jest.fn(() => Promise.resolve(data)) })
);

describe('CourseSearch', () => {
  it('runs searchComplete event', async () => {
    const docSpy = jest.spyOn(document, 'dispatchEvent');
    const container = new CourseSearch('items-st');
    await container.search('mock', {}, '');
    expect(docSpy).toHaveBeenCalled();
  });

  it('runs searchComplete event with given size', async () => {
    const docSpy = jest.spyOn(document, 'dispatchEvent');
    const container = new CourseSearch('items-st', 30);
    await container.search('mock', {}, '');
    expect(docSpy).toHaveBeenCalled();
  });

  it('Correctly throws', async () => {
    const docSpy = jest.spyOn(document, 'dispatchEvent').mockImplementation(() => {
      throw new Error('some error');
    });
    expect(async () => {
      const container = new CourseSearch('items-st', 30);
      await container.search('mock', {}, '');
    }).rejects.toThrow();
  });
});
