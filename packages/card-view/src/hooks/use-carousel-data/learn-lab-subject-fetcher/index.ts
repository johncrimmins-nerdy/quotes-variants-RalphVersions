import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { LearnLabSubjectResult } from '@nrdy-marketing-engine/card-view/src/types/carousel-container';

const learnLabSubjectFetcher = (subjectName: string) =>
  apiFetch<LearnLabSubjectResult[]>(
    `/v3/learn-lab/progress/subjects?published=true&name=${encodeURIComponent(subjectName)}`
  ).then((results) => results?.find((result) => result.subject_name === subjectName));

export default learnLabSubjectFetcher;
