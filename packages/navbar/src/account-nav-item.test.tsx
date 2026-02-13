import { render } from '@testing-library/react';
import AccountNavItem from './account-nav-item';
import * as authenticatedNav from './navbar/vt_client_navbar.en.yml';
import * as regularNav from './navbar/vt_organic_navbar.en.yml';

jest.mock('@nrdy-marketing-engine/dropdown-menu/src/use-blade-level-positioning', () => jest.fn());
describe('AccountNavItem', () => {
  beforeEach(() => {
    jest.mock('../../server/src/user/context', () => {
      return {
        useUserContext: () => {},
      };
    });
  });

  it('should render navbars with simple links', () => {
    const { container } = render(
      <AccountNavItem
        currentBlade={''}
        menu={regularNav.en.vt_organic_navbar}
        toggleBlade={() => {}}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render navbars with child items', () => {
    const { container } = render(
      <AccountNavItem
        currentBlade={''}
        menu={authenticatedNav.en.vt_client_navbar}
        toggleBlade={() => {}}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
