import { SearchResultInterface } from '../@types/schema';
import * as searchI18n from '../i18n/search.en.yml';
import SearchItems from './search-items';
import SearchSubjects from './search-subjects';

const {
  en: { search: i18n },
} = searchI18n;

/**
 * Converts an array of results to a sliced array with "+X more"
 * @param {Array} results - Array of results
 * @param {String} [href] - Optional href to make this a link to a page
 * @param {Number} [length=5] - Number of results to show
 */
function resultsWithMore(
  results: SearchResultInterface[],
  href?: string,
  length: number = 5
): SearchResultInterface[] {
  if (results.length <= length) return results;
  return results
    .slice(0, length)
    .concat([{ type: 'more', text: `+${results.length - length} more`, href }]);
}

function itemsSearchUrl(query: string): string {
  return `/classes/search?q=${encodeURIComponent(query)}`;
}

function organizeResults(
  query: string,
  subjects: SearchResultInterface[],
  items: SearchResultInterface[]
): SearchResultInterface[] {
  const subjectsHeader = subjects.length ? { type: 'header', text: i18n.results_in_tutoring } : [];
  const itemsHeader = items.length ? { type: 'header', text: i18n.results_in_classes } : [];

  if (!subjects.length && !items.length) {
    return [];
  }

  return [].concat.apply(
    [],
    [
      subjectsHeader,
      resultsWithMore(subjects),
      itemsHeader,
      resultsWithMore(items, itemsSearchUrl(query)),
    ]
  );
}

const settledResults = <T>(resultsArray: PromiseSettledResult<T>[], def: T) =>
  resultsArray.map((result) => (result.status === 'fulfilled' ? result.value : def));

/**
 * A class that queries against both Subjects and Items API and aggregates the results.
 */
export default class SearchMulti {
  searchItems;
  searchSubjects;

  constructor({
    itemsEngine = process.env.NEXT_PUBLIC_ITEMS_ENGINE,
    apiHost = process.env.NEXT_PUBLIC_VT_API_ENDPOINT,
  } = {}) {
    this.searchItems = new SearchItems({ engine: itemsEngine });
    this.searchSubjects = new SearchSubjects({ apiHost });
  }

  /**
   * Performs a fetch against the VTWA Subjects API for the given query.
   * @param {String} query - The string to query
   * @returns {Promise} - Promise containing the results as { type, text, href }
   */
  search(query: string): Promise<SearchResultInterface[]> {
    this.searchSubjects.resetAbortController();

    return Promise.allSettled([
      this.searchSubjects.search(query),
      this.searchItems.search(query),
    ]).then((resultsArray) => {
      const results = settledResults(resultsArray, []);
      return organizeResults(query, results[0], results[1]);
    });
  }
}
