import { renderHook } from '@testing-library/react';
import { CmsResult } from './fetch-nsp-data';
import { useNspContext } from './nsp-context';
import NspDataWrapper from './nsp-data-wrapper';
import useNspNavigation from './use-nsp-navigation';

jest.mock('./nsp-context');
const mockUseNspContext = useNspContext as jest.MockedFunction<typeof useNspContext>;

describe('useNspNavigation', () => {
  it('returns null if the context has no navigation', () => {
    mockUseNspContext.mockReturnValue({} as NspDataWrapper);
    const { result } = renderHook(() => useNspNavigation());
    expect(result.current).toBeNull();
  });

  it('transforms the navigation object into a compatible navigation', () => {
    const navigation: CmsResult['navigation'] = {
      menus: [
        { slug: 'logo', href: '/', text: 'Logo' },
        { slug: 'tutors', href: '/tutors', text: 'Tutors' },
        { slug: 'account', href: '/login', text: 'Log in' },
      ],
      showCart: true,
      showSearch: true,
    };

    mockUseNspContext.mockReturnValue({ navigation } as NspDataWrapper);

    const { result } = renderHook(() => useNspNavigation());
    expect(result.current).toEqual({
      logo: {
        href: '/',
        slug: 'logo',
        text: 'Logo',
      },
      navigation: {
        tutors: {
          href: '/tutors',
          slug: 'tutors',
          text: 'Tutors',
        },
      },
      right: {
        account: {
          href: '/login',
          slug: 'account',
          text: 'Log in',
        },
        cart: {
          placeholder: 'Cart',
        },
        search: {
          placeholder: 'Find your subject',
        },
      },
      showCart: true,
      showSearch: true,
    });
  });
});
