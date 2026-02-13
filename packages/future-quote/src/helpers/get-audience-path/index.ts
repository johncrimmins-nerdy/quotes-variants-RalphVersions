import type { Lead } from '@nrdy-marketing-engine/cart/@types/me';

import { AUDIENCES } from '../../../constants/audiences';

/**
 * Using the AUDIENCES list, find the first match of the lead's audience.
 * This is the path that we should redirect to for the future quote.
 */
export default function getAudiencePath(lead: Pick<Lead, 'sales_nugget_attributes'>): string {
  const audience = lead?.sales_nugget_attributes?.audience;
  if (audience) {
    // sort by longest matches first, find first match of squished audience
    for (const key of Object.keys(AUDIENCES).sort((a, b) => b.length - a.length)) {
      const regex = new RegExp(`\\b${key}\\b`, 'i');
      if (regex.test(audience.replace(/\s+/g, ' '))) {
        return '/' + AUDIENCES[key];
      }
    }
  }

  return '';
}
