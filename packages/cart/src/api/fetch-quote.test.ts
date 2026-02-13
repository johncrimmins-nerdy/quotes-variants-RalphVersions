import fetch from 'jest-fetch-mock';
import fetchQuote from './fetch-quote';

process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

describe('fetchQuote', () => {
  it('fetches a quote', async () => {
    fetch.mockResponseOnce(JSON.stringify({ id: '123' }));

    const item = await fetchQuote('123');

    expect(item).toEqual({ id: '123' });
  });
});
