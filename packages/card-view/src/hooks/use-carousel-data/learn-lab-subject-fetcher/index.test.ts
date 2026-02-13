import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import learnLabSubjectFetcher from '.';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');

describe('subjectSkillsFetcher', () => {
  it('returns the subject matching the given name', async () => {
    const mockResponse = [
      {
        id: '1',
        subject_name: 'Not Subject',
      },
      {
        id: '2',
        subject_name: 'Subject',
      },
    ];

    (apiFetch as jest.Mock).mockResolvedValue(mockResponse);
    const result = await learnLabSubjectFetcher('Subject');
    expect(result).toEqual({ id: '2', subject_name: 'Subject' });
  });
});
