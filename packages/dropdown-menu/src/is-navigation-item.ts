export function isNavigationDivider(item: NavigationItem): item is NavigationDivider {
  return item && 'divider' in item && item.divider;
}

export function isNavigationSubmenu(item: NavigationItem): item is NavigationSubmenu {
  return item && 'items' in item && !!item.items;
}

export function isNavigationLink(item: NavigationItem): item is NavigationLink {
  return !isNavigationSubmenu(item) && !isNavigationDivider(item);
}
