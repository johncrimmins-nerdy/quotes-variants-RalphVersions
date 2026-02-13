import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import fetchSubject from './fetch-subject';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
const mockApiFetch = apiFetch as jest.Mock;

describe('fetchSubject', () => {
  it('should fetch subject directory', async () => {
    const subject = 'math';
    const response = {
      data: {
        display_name: 'Mathematics',
        publish_tutoring_page: true,
      },
    };

    mockApiFetch.mockResolvedValue(response);

    const result = await fetchSubject(subject);
    expect(result).toEqual(expect.objectContaining(response.data));
    expect(result.toString()).toEqual(response.data.display_name);
    expect(apiFetch).toHaveBeenCalledWith(`/vtwa/v1/subject_directory/lookup?subject=${subject}`);
  });

  it('should return null if apiFetch fails', async () => {
    const subject = 'math';
    mockApiFetch.mockRejectedValue(new Error('Network error'));

    const result = await fetchSubject(subject);
    expect(result).toBeNull();
  });
});
