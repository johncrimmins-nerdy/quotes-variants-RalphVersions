import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import type { QuoteItem } from '@nrdy-marketing-engine/cart/@types/quote-item';

const fetchLeadQuotes = async (entityId: string, entityType: string, generateQuote: boolean) => {
  const userAction = generateQuote ? '&user_action=autoQuote' : '';
  return apiFetch<QuoteItem[]>(
    `/v1/${entityType}/${entityId}/pricing_quotes?max_expired_days=0&hydrate_collateral=true${userAction}`
  );
};

export default fetchLeadQuotes;
