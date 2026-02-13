import { ItemSearchResultItem } from '@nrdy-marketing-engine/search/@types/item-search-result';

export type CarouselAtom = 'description' | 'total_skills' | 'title';

export interface SubjectSkill {
  id: string;
  name: string;
  skills?: {
    active?: boolean;
    id: string;
    name: string;
  }[];
}

export interface AssessmentSubjectResult {
  active: boolean;
  assessment_duration: number;
  created_at: string;
  id: string;
  info: {
    diagnostic_supported: boolean;
    publishing_details: {
      lab_supported: boolean;
      published: boolean;
    };
  };
  logic_type: string;
  root_skills: SubjectSkill[];
  shuffle_answers: boolean;
  subject_name: string;
  subject_weight: number;
  updated_at: string;
  version: number;
  welcome_text: string;
}

export interface LearnLabSubjectResult {
  aliases: string[];
  grades: {
    id: number;
    name: string;
  }[];
  id: string;
  subject_name: string;
}

export interface CarouselItemSearch {
  __typename: 'ItemSearchRecord';
  atoms: CarouselAtom[];
  businessUnits: string[];
  clickable?: boolean;
  filters: Record<string, string>;
  grades: string[];
  href?: string;
  parentTags: string[];
  productType: string;
  query: string;
  size: number;
  subjects: string[];
}

export interface CarouselSubjectSearch {
  __typename: 'SubjectSearchRecord';
  atoms: CarouselAtom[];
  href?: string;
  subject: string;
}

export type SubjectSearchResult = { skills: SubjectSkill[]; subject: LearnLabSubjectResult };

export type CarouselSearchResult = ItemSearchResultItem[] | SubjectSearchResult;

export type CarouselSearch = CarouselItemSearch | CarouselSubjectSearch;
