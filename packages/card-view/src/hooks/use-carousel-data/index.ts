import type {
  CarouselSearch,
  CarouselSearchResult,
  LearnLabSubjectResult,
  SubjectSearchResult,
  SubjectSkill,
} from '../../types/carousel-container';

import { useMemo } from 'react';
import useSWR from 'swr';
import itemSearchFetcher from './item-search-fetcher';
import subjectFetcher from './learn-lab-subject-fetcher';
import subjectSkillsFetcher from './subject-skills-fetcher';

const useItemSearchData = (search: CarouselSearch) =>
  useSWR(search.__typename === 'ItemSearchRecord' ? search : null, itemSearchFetcher);

const useLearnLabSubjectData = (search: CarouselSearch) =>
  useSWR(search.__typename === 'SubjectSearchRecord' ? search.subject : null, subjectFetcher);

const useSubjectSkillsFetcher = (subject: LearnLabSubjectResult) =>
  useSWR<SubjectSkill[]>(subject?.id, subjectSkillsFetcher);

function useCarouselData(search: CarouselSearch): {
  data: CarouselSearchResult;
  error: any;
  isLoading: boolean;
} {
  // item search
  const item = useItemSearchData(search);

  // subject search
  const subject = useLearnLabSubjectData(search);
  const skills = useSubjectSkillsFetcher(subject?.data);
  const subjectSearchResult = useMemo<SubjectSearchResult>(
    () => (subject?.data || skills?.data) && { skills: skills?.data, subject: subject?.data },
    [subject?.data, skills?.data]
  );

  // Depending on the kind of search we're doing, we need to fetch different data.
  // So only one of `item` or `subjectSearchResult` will have returned data. Likewise if any error
  // happens we will only have one error from any of the fetchers.

  return {
    data: item.data || subjectSearchResult,
    error: item.error || subject.error || skills.error,
    isLoading: item.isLoading || subject.isLoading || skills.isLoading,
  };
}

export default useCarouselData;
