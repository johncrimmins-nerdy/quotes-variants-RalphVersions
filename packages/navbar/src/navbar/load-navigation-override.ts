import type { CmsResult } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';

export default function loadNavigationOverride(page: CmsResult['page'], fallback: NavigationMenu) {
  const menus = Object.fromEntries(page.navigation.menus.map((menu) => [menu.slug, menu]));
  const { logo, become_a_tutor, account, ...navigation } = menus;

  const right: NavigationRight = {
    search: page.navigation.showSearch ? fallback.right.search : undefined,
    cart: page.navigation.showCart ? fallback.right.cart : undefined,
    account,
  };

  const override: NavigationMenu = {
    logo,
    navigation,
    become_a_tutor,
    right,
  };

  return override;
}
