import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import type { Lead } from '@nrdy-marketing-engine/cart/@types/me';
import fetchLeadFromLeadsHub from './fetch-lead-from-leads-hub';
import isMongoId from './is-mongo-id';

const fetchLead = async (leadId: string, token: string): Promise<Lead> => {
  if (!leadId || !token) return;

  if (isMongoId(leadId)) {
    return fetchLeadFromLeadsHub(leadId, token);
  }

  const url = `/vtwa/v5/leads/${leadId}`;
  return apiFetch<Lead>(url, { token });
};

export default fetchLead;
