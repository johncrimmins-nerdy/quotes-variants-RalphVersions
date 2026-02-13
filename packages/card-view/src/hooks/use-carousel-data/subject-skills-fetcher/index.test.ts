import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { AssessmentSubjectResult } from '@nrdy-marketing-engine/card-view/src/types/carousel-container';
import subjectSkillsFetcher from '.';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');

describe('subjectSkillsFetcher', () => {
  it('returns the root_skills from the response', async () => {
    const mockResponse = {
      root_skills: [{ id: '1', name: 'Skill' }],
    } as AssessmentSubjectResult;
    (apiFetch as jest.Mock).mockResolvedValue(mockResponse);

    const result = await subjectSkillsFetcher('uuid');

    expect(result).toEqual([{ id: '1', name: 'Skill' }]);
  });
});
