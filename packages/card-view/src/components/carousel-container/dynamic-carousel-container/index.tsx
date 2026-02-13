'use client';

import type { ItemSearchResultItem } from '@nrdy-marketing-engine/search/@types/item-search-result';
import type { CarouselSearch, CarouselSearchResult } from '../../../types/carousel-container';

import { SubjectDirectoryResult } from '@nrdy-marketing-engine/organic/app/types/subject-directory-result';
import useCarouselData from '../../../hooks/use-carousel-data';
import ItemCarouselContainer from '../item-carousel-container';
import SubjectSkillsCarouselContainer from '../subject-skills-carousel-container';

interface DynamicCarouselContainerProps {
  search: CarouselSearch;
  subject?: SubjectDirectoryResult;
}

const isItemSearchResult = (
  data: CarouselSearchResult,
  search: CarouselSearch
): data is ItemSearchResultItem[] => search.__typename === 'ItemSearchRecord';

function DynamicCarouselContainer({ search }: DynamicCarouselContainerProps) {
  const { data } = useCarouselData(search);

  if (isItemSearchResult(data, search)) return <ItemCarouselContainer data={data} />;
  return <SubjectSkillsCarouselContainer {...search} {...data} />;
}

export default DynamicCarouselContainer;
