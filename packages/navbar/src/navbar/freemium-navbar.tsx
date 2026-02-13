import NavbarDetails from './navbar-details';
import { en } from './vt_freemium_navbar.en.yml';

export default function FreemiumNavbar() {
  return <NavbarDetails menu={en.vt_freemium_navbar} />;
}
