import type { CmsQuery } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import { headers } from 'next/headers';
import getUserType, { UserType } from './user/@types/get-user';
import type { UserContextInterface } from './user/context';

const CMS_LOCALES = {
  '/ca': 'en_CA',
  ca: 'en_CA',
  '/gb': 'en_GB',
  gb: 'en_GB',
};

const navbars: Record<UserType, string> = {
  client: 'vt_organic_navbar_authenticated',
  freemium: 'vt_freemium_navbar',
  member: 'vt_membership_navbar_standard_subjects',
  none: 'vt_organic_navbar',
  student: 'student_navbar',
};

/**
 * Builds a vt-cms-proxy query for fetching navigation data. This is used by
 * `withNspDataProps` to dynamically fetch navigation data (or not) for a page.
 */
function buildNavigationCmsQuery(
  navigation: boolean | string,
  userContext?: UserContextInterface
): CmsQuery {
  const locale = headers().get('x-nme-route-intl');

  if (!navigation) return undefined;

  // allow navigation slug to be hardcoded
  if (typeof navigation === 'string') return { model: 'navigation', slug: navigation };

  if (locale && CMS_LOCALES[locale]) {
    return {
      model: 'navigation',
      slug: navbars[getUserType(userContext)],
      locale: CMS_LOCALES[locale],
    };
  }
  return { model: 'navigation', slug: navbars[getUserType(userContext)] };
}

export default buildNavigationCmsQuery;
