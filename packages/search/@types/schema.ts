export interface SearchResultInterface {
  href?: string;
  text: string;
  type?: string;
}

export type SearchResultsType = 'EMPTY' | 'ERROR' | 'FETCHING' | SearchResultInterface[];
