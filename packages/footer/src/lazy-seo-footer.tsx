import { Lazy } from '@nrdy-marketing-engine/lazy';
import UserContextFetch from '../../organic/app/helpers/user-context-fetch';
import SeoFooter from './seo-footer';

export default function LazySeoFooter() {
  const isLoggedIn = new UserContextFetch().isLoggedIn;
  return (
    <Lazy>
      <SeoFooter userLoggedIn={isLoggedIn} />
    </Lazy>
  );
}
