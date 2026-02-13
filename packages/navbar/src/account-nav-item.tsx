import { ComponentProps } from 'react';
import Navigation, { NavigationRootItem } from './navigation';

type AccountNavItemProps = ComponentProps<typeof Navigation>;

const AccountNavItem = ({
  currentBlade,
  toggleBlade,
  className,
  menu,
  setBlade,
}: AccountNavItemProps) => (
  <NavigationRootItem
    className={className}
    currentBlade={currentBlade}
    item={menu.right.account}
    setBlade={setBlade}
    tag="div"
    toggleBlade={toggleBlade}
  />
);

export default AccountNavItem;
