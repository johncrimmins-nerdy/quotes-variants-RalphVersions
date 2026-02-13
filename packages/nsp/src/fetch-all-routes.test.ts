import fetchAllRoutes from './fetch-all-routes';
import fetchNspData from './fetch-nsp-data';

jest.mock('./fetch-nsp-data');
const mockRequest = fetchNspData as jest.MockedFunction<typeof fetchNspData>;

describe('fetchAllRoutes', () => {
  it('requests a page', async () => {
    mockRequest.mockReturnValueOnce(
      Promise.resolve({
        allRoutes: [{ slug: 'slug-1' }, { slug: 'slug-2' }],
      })
    );

    const output = await fetchAllRoutes();
    expect(output).toEqual([{ slug: 'slug-1' }, { slug: 'slug-2' }]);
    expect(mockRequest).toHaveBeenCalledWith({
      model: 'routes',
    });
  });
});
