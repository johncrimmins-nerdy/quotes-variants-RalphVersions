import tokenService from '@nrdy-marketing-engine/auth/src/token-service';
import type { Lead } from '@nrdy-marketing-engine/cart/@types/me';
import type { MembershipPlan } from '@nrdy-marketing-engine/price-card/src/types';
import fetchLead from '../fetch-lead';
import fetchQuotes from '../fetch-quotes';

/**
 * Called on the server side, fetches the lead and quotes for the current user.
 */
export default async function fetchFutureQuoteData(
  leadId: string,
  clientId: string,
  generateQuote: boolean
): Promise<[MembershipPlan[], Lead]> {
  let token;
  //for testing locally we should test with local auth token

  try {
    token = (await tokenService.getToken())?.access_token;
  } catch {} // do not fail page if token service is unavailable

  const [quotes, lead] = await Promise.all([
    fetchQuotes(leadId, clientId, generateQuote),
    fetchLead(leadId, token),
  ]).catch((e) => {
    if (e?.body?.includes('Not Found Error')) {
      throw e;
    } else return [[]] as [MembershipPlan[]];
  });

  return [quotes, lead];
}
