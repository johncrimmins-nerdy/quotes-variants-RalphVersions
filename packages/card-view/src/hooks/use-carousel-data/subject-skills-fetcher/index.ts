import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { AssessmentSubjectResult } from '@nrdy-marketing-engine/card-view/src/types/carousel-container';

const subjectSkillsFetcher = (uuid: string) =>
  apiFetch<AssessmentSubjectResult>(`/v1/assessment_dx/subjects/${uuid}?taxonomy=true`).then(
    (res) => res.root_skills
  );

export default subjectSkillsFetcher;
