import fetch from 'jest-fetch-mock';
import getSeoData from './get-seo-data';
process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

const mockData = {
  url: '/german-tutors',
  subject: 'german',
  vt_type: 'tutor gallery',
  location: '',
  page_type: 'subject',
  segment: 'b',
};

describe('getSeoData', () => {
  it('fetches seo data', async () => {
    fetch.mockResponseOnce(JSON.stringify(mockData));
    const response = await getSeoData('/german-tutors');
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/v1/seo-read/route-lookup/lookup?slug=/german-tutors',
      {
        credentials: 'include',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'x-vt-requestid': expect.anything(),
        },
        mode: 'cors',
      }
    );
    expect(response).toEqual({
      url: '/german-tutors',
      subject: 'german',
      vt_type: 'tutor gallery',
      location: '',
      page_type: 'subject',
      segment: 'b',
    });
  });
});
