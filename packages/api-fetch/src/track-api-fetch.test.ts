import trackApiFetch from './track-api-fetch';
import apiFetch from './api-fetch';
import vtRequestId from './vt-request-id';

jest.mock('./vt-request-id');
const mockVtRequestId = vtRequestId as jest.MockedFunction<typeof vtRequestId>;

jest.mock('./track-api-fetch');
const mockTrackApiFetch = trackApiFetch as jest.MockedFunction<typeof trackApiFetch>;

describe('trackApiFetch', () => {
  it('fetches and returns a JSON promise', async () => {
    // mock the request id
    mockVtRequestId.mockReturnValue('FAKE_VT_REQUEST_ID');

    fetchMock.mockResponseOnce(JSON.stringify({ status: 'ok' }));
    await apiFetch(`/dummy`, {
      method: 'POST',
      body: JSON.stringify({}),
    });

    // this api fetch should generate 3 trackApiFetch calls
    // 1. start with the url
    // 2. body with the request id and body
    // 3. response_success with the request id, status, statusText, and body
    expect(mockTrackApiFetch).toHaveBeenCalledWith(
      'apiFetch',
      'start',
      'POST https://api.example.com/dummy'
    );
    expect(mockTrackApiFetch).toHaveBeenCalledWith('apiFetch', 'body', 'FAKE_VT_REQUEST_ID {}');
    expect(mockTrackApiFetch).toHaveBeenCalledWith(
      'apiFetch',
      'response_success',
      'FAKE_VT_REQUEST_ID 200 OK {"status":"ok"}'
    );
  });
});
