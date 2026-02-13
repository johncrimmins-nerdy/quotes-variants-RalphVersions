import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import fetchLinkBlocks from './fetch-link-blocks';

jest.mock('@nrdy-marketing-engine/api-fetch', () => ({
  apiFetch: jest.fn((path: string) => {
    if (
      path ===
      '/vtwa/v1/link_blocks_directory/lookup?full_path=https%3A%2F%2Fwww.example.com%2Ftest'
    ) {
      return Promise.resolve({ data: {} });
    }

    return Promise.reject(new Error('Failed to fetch'));
  }),
}));

describe('fetchLinkBlocks', () => {
  it('calls apiFetch with the fully-qualified url as a full_path param', () => {
    fetchLinkBlocks('/test');
    expect(apiFetch).toHaveBeenCalledWith(
      '/vtwa/v1/link_blocks_directory/lookup?full_path=https%3A%2F%2Fwww.example.com%2Ftest'
    );
  });

  it('correctly builds the url when there are query params present', () => {
    fetchLinkBlocks('/test?subject=accounting&locale_id=11');
    expect(apiFetch).toHaveBeenCalledWith(
      '/vtwa/v1/link_blocks_directory/lookup?full_path=https%3A%2F%2Fwww.example.com%2Ftest&subject=accounting&locale_id=11'
    );
  });

  it('calls apiFetch but the service is unavailable', async () => {
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    await fetchLinkBlocks('/test2');

    expect(consoleErrorSpy).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(new Error('Failed to fetch'));
  });
});
