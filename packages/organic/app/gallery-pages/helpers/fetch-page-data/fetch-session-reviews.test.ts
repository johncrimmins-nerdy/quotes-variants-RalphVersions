import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import fetchSessionReviews from './fetch-session-reviews';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
const mockApiFetch = apiFetch as jest.Mock;

describe('fetchSessionReviews', () => {
  it('should fetch session reviews', async () => {
    const subject = 'subject';
    const response = {
      data: [
        {
          session_review: 'session_review',
          star_rating: 5,
          tutor_first_name: 'tutor_first_name',
          tutor_image_url: 'tutor_image_url',
        },
      ],
    };

    mockApiFetch.mockResolvedValue(response);

    const result = await fetchSessionReviews(subject);
    expect(result).toEqual(response.data);
    expect(apiFetch).toHaveBeenCalledWith(
      `/vtwa/v1/session_reviews_directory/lookup?page_key=subject_page::${subject}&stub_set_name=Subject+page`
    );
  });

  it('should return empty array if apiFetch fails', async () => {
    const subject = 'subject';
    mockApiFetch.mockRejectedValue({});

    const result = await fetchSessionReviews(subject);
    expect(result).toEqual([]);
  });
});
