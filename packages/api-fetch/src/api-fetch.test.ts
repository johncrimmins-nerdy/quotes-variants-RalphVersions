import fetchMock from 'jest-fetch-mock';
import apiFetch from './api-fetch';

describe('apiFetch', () => {
  it('fetches and returns a JSON promise', async () => {
    fetchMock.mockResponseOnce(JSON.stringify({ status: 'ok' }));
    const result = await apiFetch('/api/v1/health');
    expect(result).toEqual({ status: 'ok' });
  });

  it('works with empty data', async () => {
    fetchMock.mockResponseOnce('');
    const result = await apiFetch('/api/v1/health');
    expect(result).toEqual(null);
  });

  it('throws errors for http failures', async () => {
    fetchMock.mockResponseOnce('Not found', { status: 404 });
    expect(apiFetch('/api/v1/health')).rejects.toThrow('Error fetching data');
  });

  it('throws errors for http failures with JSON error messages', async () => {
    fetchMock.mockResponseOnce(JSON.stringify({ error: 'not ok' }), { status: 422 });
    expect(apiFetch('/api/v1/health')).rejects.toThrow('not ok');
  });
});
