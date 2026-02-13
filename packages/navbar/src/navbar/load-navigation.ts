import type { CmsResult } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import loadNavigationOverride from './load-navigation-override';
import { en } from './vt_organic_navbar.en.yml';

export default function loadNavigation(page: CmsResult['page']) {
  if (page?.navigation?.menus) return loadNavigationOverride(page, en.vt_organic_navbar);
  return en.vt_organic_navbar;
}
