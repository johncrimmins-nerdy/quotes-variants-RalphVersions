import fetchNspData from './fetch-nsp-data';
import fetchNmePage from './fetch-nme-page';

jest.mock('./fetch-nsp-data');
const mockRequest = fetchNspData as jest.MockedFunction<typeof fetchNspData>;

describe('fetchNmePage', () => {
  it('requests an NME page', async () => {
    mockRequest.mockReturnValueOnce(
      Promise.resolve({
        nmePage: {
          slug: 'SLUG',
          indexable: false,
          seoMetadata: {
            title: '',
            description: '',
          },
          hero: [],
          body: 'bar',
        },
      })
    );

    const output = await fetchNmePage('slug');

    expect(output).toEqual({
      slug: 'SLUG',
      indexable: false,
      seoMetadata: {
        title: '',
        description: '',
      },
      hero: [],
      body: 'bar',
    });

    expect(mockRequest).toHaveBeenCalledWith({
      model: 'nme_page',
      slug: 'slug',
    });
  });
});
