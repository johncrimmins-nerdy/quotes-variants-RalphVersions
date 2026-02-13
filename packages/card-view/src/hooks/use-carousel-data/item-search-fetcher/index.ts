import { CarouselItemSearch } from '@nrdy-marketing-engine/card-view/src/types/carousel-container';
import { logError } from '@nrdy-marketing-engine/error-handling';
import { NonAbortableItemSearch } from '@nrdy-marketing-engine/search/src/item-search';

const buildAllFilters = (search: CarouselItemSearch) => {
  const all = [];
  for (const key of ['business_units', 'grades', 'subjects', 'product_type', 'parent_tags']) {
    const camelCaseKey = key.replace(/_(\w)/, (m) => m[1].toUpperCase());
    if (search[camelCaseKey]?.length) {
      all.push({ [key]: search[camelCaseKey] });
    }
  }
  for (const [key, value] of Object.entries(search.filters)) {
    all.push({ [key]: value });
  }
  return all;
};

const itemSearchFetcher = async (search: CarouselItemSearch) => {
  try {
    const client = NonAbortableItemSearch(`items-${process.env.NEXT_PUBLIC_ITEMS_ENGINE}`);

    const result = await client.search(search.query, {
      filters: { all: buildAllFilters(search) },
      page: { current: 1, size: search.size },
    });

    return result.rawResults;
  } catch (ex) {
    logError(ex);
  }
};

export default itemSearchFetcher;
