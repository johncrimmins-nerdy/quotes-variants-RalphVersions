import {
  getSubscriptionItems,
  toMembershipPlan,
} from '@nrdy-marketing-engine/cart/src/api/line-item/fetch-items-v2';
import fetchItems from '../fetch-items';
import fetchLeadQuotes from '../fetch-lead-quotes';

const fetchQuotes = async (leadId: string, clientId: string, generateQuote: boolean) => {
  if (!leadId && !clientId) return [];

  const entityId = clientId || leadId;
  const entityType = clientId ? 'clients' : 'leads';

  return fetchLeadQuotes(entityId, entityType, generateQuote).then((leadQuotes) => {
    const validQuotes = leadQuotes.filter((quote) => Boolean(quote?.items?.length));
    const promises = validQuotes.map((quote) => fetchItems(quote.items[0].item_id));
    return Promise.all(promises).then((catalogs) =>
      getSubscriptionItems(catalogs, validQuotes).map(toMembershipPlan)
    );
  });
};

export default fetchQuotes;
