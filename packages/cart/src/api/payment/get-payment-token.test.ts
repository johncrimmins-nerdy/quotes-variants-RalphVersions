import fetchMock from 'jest-fetch-mock';
import getPaymentToken from './get-payment-token';

describe('getPaymentToken', () => {
  it('should call fetch', async () => {
    fetchMock.mockResponseOnce(JSON.stringify({ token: 'token' }));
    await expect(getPaymentToken()).resolves.toEqual('token');
  });
});
