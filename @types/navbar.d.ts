interface NavigationLink {
  href: string;
  text: string;
}

interface NavigationDivider {
  divider: true;
}

interface NavigationSubmenu {
  items: NavigationItem[];
  text: string;
}

interface NavigationPlaceholder {
  placeholder: string;
}

declare type NavigationItem = NavigationLink | NavigationDivider | NavigationSubmenu;

declare interface NavigationRoot {
  href: string;
  items?: NavigationItem[];
  slug?: string;
  text: string;
}

declare interface NavigationRight {
  account: NavigationRoot;
  cart?: NavigationPlaceholder;
  search?: NavigationPlaceholder;
}

declare interface NavigationMenu {
  become_a_tutor?: NavigationLink;
  logo?: NavigationItem;
  navigation: {
    [key: string]: NavigationRoot;
  };
  right?: NavigationRight;
  showCart?: boolean;
  showSearch?: boolean;
  slug?: string;
}
