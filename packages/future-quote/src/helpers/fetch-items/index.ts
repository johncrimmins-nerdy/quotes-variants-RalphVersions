import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import type { CatalogItem } from '@nrdy-marketing-engine/cart/@types/catalog-item';

type FetchItemsResponse = { data: { attributes: CatalogItem } };
const fetchItems = async (itemId: string) =>
  apiFetch<FetchItemsResponse>(`/v2/items/${itemId}`).then((res) => res.data.attributes);

export default fetchItems;
