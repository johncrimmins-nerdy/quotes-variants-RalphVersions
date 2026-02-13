import { useNspContext } from '@nrdy-marketing-engine/nsp';
import loadNavigation from './load-navigation';
import NavbarDetails from './navbar-details';

export default function OrganicNavbar() {
  const { page } = useNspContext();
  const menu = loadNavigation(page);
  return <NavbarDetails menu={menu} />;
}
