import { Student } from '@nrdy-marketing-engine/cart/@types/me';
import useNspNavigation from '@nrdy-marketing-engine/nsp/src/use-nsp-navigation';
import { UserContextInterface, UserCtx } from '@nrdy-marketing-engine/server/src/user/context';
import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import Navbar from './navbar';
import * as useSearchTakeover from './use-search-takeover';

jest.mock('@nrdy-marketing-engine/nsp/src/use-nsp-navigation', () => jest.fn());
jest.mock('@nrdy-marketing-engine/dropdown-menu/src/use-blade-level-positioning', () => jest.fn());
const mockNspNavigation = useNspNavigation as jest.MockedFunction<typeof useNspNavigation>;

const mockStudents: Student[] = [
  {
    enablements: [{ product: { short_name: 'active_membership' } }],
    enrolled: true,
    first_name: 'John',
    grade_list_id: 1,
    id: '123',
    last_name: 'Doe',
    student_user_id: '123',
    user_id: '123',
    uuid: '123',
  },
];

const mockUserContext = {
  clientID: '',
  loading: false,
  user: {
    entity: {
      client_id: '123',
      client_uuid: '123',
      is_client: true,
      product_state: 'one_on_one_membership',
      role: 'client',
    } as any,
    students: [mockStudents[0]],
    token: null,
  },
};

describe('Navbar Component', () => {
  it('renders regular navigation menu', async () => {
    const { container, findByText } = await render(<Navbar />);
    expect(container).toMatchSnapshot();
    await expect(findByText('Sign In')).resolves.toBeInTheDocument();
  });

  it('can render navigation from NSP', async () => {
    mockNspNavigation.mockReturnValueOnce({
      slug: 'authenticated_navbar',
      navigation: {
        root: {
          text: 'Academic',
          href: '/academic',
        },
      },
    });

    const { findByText } = await render(<Navbar />);
    expect(await findByText('Academic')).toBeInTheDocument();
  });

  it('can render with search takeover', async () => {
    jest.spyOn(useSearchTakeover, 'default').mockReturnValue({
      checkSearchTakeover: jest.fn(),
      showSearchTakeover: true,
      searchRef: { current: null },
    });

    const { container, findByPlaceholderText } = await render(<Navbar />);
    await act(async () => expect(container).toMatchSnapshot());
    expect(await findByPlaceholderText('Find your subject')).toBeInTheDocument();
  });

  it('can dropdown menu', async () => {
    const { findByText } = await render(<Navbar />);
    const dropdown = await findByText('Academic');
    await act(async () => dropdown.click());
    expect(await findByText('Academic')).toHaveClass('dropup-arrow');
    await act(async () => dropdown.click());
    expect(await findByText('Academic')).not.toHaveClass('dropup-arrow');
  });

  describe('when logged in as a client', () => {
    it('renders client navigation menu', async () => {
      const userContext = JSON.parse(JSON.stringify(mockUserContext));
      userContext.user.entity.product_state = 'foo';
      userContext.user.entity.role = 'client';

      const { findByText } = await act(async () =>
        render(
          <UserCtx.Provider value={userContext}>
            <Navbar />
          </UserCtx.Provider>
        )
      );

      await expect(findByText('Account')).resolves.toBeInTheDocument();
    });
  });

  describe('on focus of search input', () => {
    it('shows search takeover', async () => {
      const searchTakeoverMock = {
        checkSearchTakeover: jest.fn(),
        showSearchTakeover: false,
        searchRef: { current: null },
      };
      jest.spyOn(useSearchTakeover, 'default').mockReturnValue(searchTakeoverMock);

      const { findByPlaceholderText } = await act(async () => render(<Navbar />));
      const searchInput = await findByPlaceholderText('Find your subject');
      act(() => searchInput.focus());
      expect(searchTakeoverMock.checkSearchTakeover).toHaveBeenCalled();
    });
  });

  describe('when logged in as a member', () => {
    it('renders the MembershipNavbar', async () => {
      const { findAllByText } = await act(async () =>
        render(
          <UserCtx.Provider value={mockUserContext}>
            <Navbar />
          </UserCtx.Provider>
        )
      );
      expect((await findAllByText('Account')).length).toBeGreaterThan(0);
    });
  });

  describe('when logged in as freemium', () => {
    it('renders the FreemiumNavbar', async () => {
      const userContext = JSON.parse(JSON.stringify(mockUserContext));
      userContext.user.entity.product_state = 'free_class';

      const { findAllByText } = await act(async () =>
        render(
          <UserCtx.Provider value={userContext}>
            <Navbar />
          </UserCtx.Provider>
        )
      );

      expect((await findAllByText('Upgrade Your Membership')).length).toBeGreaterThan(0);
    });
  });

  describe('when logged in as a student', () => {
    it('renders the StudentNavbar', async () => {
      const userContext: UserContextInterface = {
        clientID: '1',
        user: {
          entity: {
            id: '1',
            role: 'student',
            is_client: false,
          } as any,
          students: [
            {
              user_id: 'user_id',
              uuid: 'uuid',
            } as any,
          ],
          token: null,
        },
      };

      const { findByText } = await act(async () =>
        render(
          <UserCtx.Provider value={userContext}>
            <Navbar />
          </UserCtx.Provider>
        )
      );
      await expect(findByText('Learning Lab')).resolves.toBeInTheDocument();
      await expect(findByText('Go Home')).resolves.toBeInTheDocument();
    });
  });
});
