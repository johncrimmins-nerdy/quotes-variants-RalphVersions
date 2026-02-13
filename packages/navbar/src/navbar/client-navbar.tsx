import NavbarDetails from './navbar-details';
import { en } from './vt_client_navbar.en.yml';

export default function ClientNavbar() {
  return <NavbarDetails menu={en.vt_client_navbar} />;
}
