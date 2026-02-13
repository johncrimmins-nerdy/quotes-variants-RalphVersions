import NavbarDetails from './navbar-details';
import { en } from './vt_membership_navbar.en.yml';

export default function MembershipNavbar() {
  return <NavbarDetails menu={en.vt_membership_navbar_standard_subjects} />;
}
