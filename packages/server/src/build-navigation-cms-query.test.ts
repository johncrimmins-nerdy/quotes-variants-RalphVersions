import { Student } from '@nrdy-marketing-engine/cart/@types/me';
import { headers } from 'next/headers';
import buildNavigationCmsQuery from './build-navigation-cms-query';

jest.mock('next/headers');
const mockHeaders = headers as jest.MockedFunction<typeof headers>;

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

describe('buildNavigationCmsQuery', () => {
  beforeEach(() => {
    mockHeaders.mockReturnValue(new Headers({}));
  });

  it('returns undefined if navigation is falsy', () => {
    expect(buildNavigationCmsQuery(false)).toBeUndefined();
  });

  it('returns the explicit navigation query if navigation is a string', () => {
    expect(buildNavigationCmsQuery('override')).toEqual({
      model: 'navigation',
      slug: 'override',
    });
  });

  it('returns vt_organic_navbar_authenticated for a client', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'foo';
    userContext.user.entity.role = 'client';

    expect(buildNavigationCmsQuery(true, userContext)).toEqual({
      model: 'navigation',
      slug: 'vt_organic_navbar_authenticated',
    });
  });

  it('returns vt_freemium_navbar for a freemium user', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'free_class';

    expect(buildNavigationCmsQuery(true, userContext)).toEqual({
      model: 'navigation',
      slug: 'vt_freemium_navbar',
    });
  });

  it('returns vt_membership_navbar_standard_subjects for a learning member', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'one_on_one_membership';

    expect(buildNavigationCmsQuery(true, mockUserContext)).toEqual({
      model: 'navigation',
      slug: 'vt_membership_navbar_standard_subjects',
    });
  });

  it('returns the default navigation query if navigation is true', () => {
    expect(buildNavigationCmsQuery(true)).toEqual({
      model: 'navigation',
      slug: 'vt_organic_navbar',
    });
  });
});

describe('buildNavigationCmsQuery with locale', () => {
  beforeEach(() => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-route-intl': '/ca' }));
  });

  it('returns the locale-specific navigation query if locale is set', () => {
    expect(buildNavigationCmsQuery(true, mockUserContext)).toEqual({
      model: 'navigation',
      slug: 'vt_membership_navbar_standard_subjects',
      locale: 'en_CA',
    });
  });
});
