import ItemSearch from './item-search';

/**
 * Raise event with results for anyone that wants it
 *
 * @param {object} ResultList object from ElasticAppSearch
 */
function raiseEvent(eventName, data) {
  const event = new CustomEvent(eventName, { detail: data });
  document.dispatchEvent(event);
}

/**
 * Class that wraps the ElasticAppSearch interface
 */
export default class CourseSearch {
  client;
  defaults;

  constructor(engine, size = 24) {
    this.client = ItemSearch(engine);

    this.defaults = {
      page: { size },
      filters: '',
    };
  }

  /**
   * Execute the search
   * @param {string} search term to search for
   * @param {object} options object to override defaults
   * @param {string} targetId of the target element for the search results
   */
  async search(query, options, targetId) {
    try {
      const opts = { ...this.defaults, ...options };
      const response = await this.client.search(query, opts);
      raiseEvent('searchComplete', {
        rawResults: response.rawResults,
        rawInfo: response.rawInfo,
        targetId,
      });
      return response;
    } catch (e) {
      console.error(e);
      throw new Error(e);
    }
  }
}
