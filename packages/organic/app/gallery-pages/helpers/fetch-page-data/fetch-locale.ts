import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { LocaleDirectoryResult } from '@nrdy-marketing-engine/organic/app/types/locale-directory-result';
import { headers } from 'next/headers';
import displayable from './displayable';

interface FetchLocaleProps {
  geoId?: string;
  locInterestMs?: string;
  locPhysicalMs?: string;
  locale?: string;
}

async function fetchLocale({
  locale = headers().get('x-nme-route-locale'),
  geoId = headers().get('x-nme-param-geoid'),
  locInterestMs = headers().get('x-nme-param-loc_interest_ms'),
  locPhysicalMs = headers().get('x-nme-param-loc_physical_ms'),
}: FetchLocaleProps = {}): Promise<LocaleDirectoryResult | null> {
  if (!locale) return null;

  try {
    let path = `/vtwa/v1/locale_directory/lookup?locale=${locale}`;
    if (geoId) path += `&geoid=${geoId}`;
    if (locInterestMs) path += `&loc_interest_ms=${locInterestMs}`;
    if (locPhysicalMs) path += `&loc_physical_ms=${locPhysicalMs}`;

    const response = await apiFetch<{ data: { locale: LocaleDirectoryResult } }>(path);
    return displayable(response.data.locale, 'display');
  } catch (err) {
    return null;
  }
}

export default fetchLocale;
