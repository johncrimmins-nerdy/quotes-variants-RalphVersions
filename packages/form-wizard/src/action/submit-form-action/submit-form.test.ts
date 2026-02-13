import submitForm from './submit-form';
import fetchMock from 'jest-fetch-mock';

fetchMock.enableMocks();

describe('submitForm', () => {
  const url = 'https://api.example.com/v1/contact/requests';

  it('returns ok json responses', async () => {
    const body = JSON.stringify({ message: 'OK' });
    fetchMock.mockOnceIf(url, async () => ({ status: 200, body }));
    await expect(submitForm(url)).resolves.toEqual({ message: 'OK' });
  });

  it('returns empty response for 204', async () => {
    const body = JSON.stringify({ message: 'OK' });
    fetchMock.mockOnceIf(url, async () => ({ status: 204, body }));
    await expect(submitForm(url)).resolves.toEqual({});
  });

  it('passes down API errors with errors in the response', async () => {
    const body = JSON.stringify({ error: 'Problem!' });
    fetchMock.mockOnceIf(url, async () => ({ status: 500, body }));
    await expect(submitForm(url)).rejects.toEqual(new Error('Problem!'));
  });

  it('translates non-JSON success into a simple success', async () => {
    fetchMock.mockOnceIf(url, async () => ({ status: 200, body: 'Ok!' }));
    await expect(submitForm(url)).resolves.toEqual({});
  });

  it('translates non-JSON failure into an error', async () => {
    fetchMock.mockOnceIf(url, async () => ({ status: 404, body: 'Not found' }));
    await expect(submitForm(url)).rejects.toEqual(new Error('Not found'));
  });
});
