import { CmsResult } from '@nrdy-marketing-engine/nsp';
import loadNavigation from './load-navigation';
import { en } from './vt_organic_navbar.en.yml';
const { vt_organic_navbar } = en;

const defaultPage: CmsResult['page'] = {
  body: {},
  seoMetadata: {
    title: '',
    description: '',
  },
  slug: '',
  indexable: false,
  abTests: [],
};

describe('loadNavigation', () => {
  it('returns regular navigation', () => {
    const page: CmsResult['page'] = { ...defaultPage };
    expect(loadNavigation(page)).toEqual(vt_organic_navbar);
  });

  describe('when page has a navigation override', () => {
    it('maps override menus correctly', () => {
      const page: CmsResult['page'] = {
        ...defaultPage,
        navigation: {
          showSearch: false,
          showCart: false,
          menus: [
            { slug: 'logo', text: 'logoValue', href: '/' },
            { slug: 'become_a_tutor', text: 'tutorValue', href: '/' },
            { slug: 'account', text: 'accountValue', href: '/' },
          ],
        },
      };

      const expected = {
        logo: { slug: 'logo', text: 'logoValue', href: '/' },
        navigation: {},
        become_a_tutor: { slug: 'become_a_tutor', text: 'tutorValue', href: '/' },
        right: {
          account: { slug: 'account', text: 'accountValue', href: '/' },
        },
      };

      expect(loadNavigation(page)).toEqual(expected);
    });

    it('assigns search and account correctly', () => {
      const page: CmsResult['page'] = {
        ...defaultPage,
        navigation: {
          showSearch: true,
          showCart: true,
          menus: [
            { slug: 'logo', text: 'logoValue', href: '/' },
            { slug: 'become_a_tutor', text: 'tutorValue', href: '/' },
            { slug: 'account', text: 'accountValue', href: '/' },
          ],
        },
      };

      const expected = {
        logo: { slug: 'logo', text: 'logoValue', href: '/' },
        navigation: {},
        become_a_tutor: { slug: 'become_a_tutor', text: 'tutorValue', href: '/' },
        right: {
          search: vt_organic_navbar.right.search,
          cart: vt_organic_navbar.right.cart,
          account: { slug: 'account', text: 'accountValue', href: '/' },
        },
      };

      expect(loadNavigation(page)).toEqual(expected);
    });
  });
});
