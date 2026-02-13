import getUserType, { isFreemiumByDeactivation, isFreemiumByProductState } from './get-user';

const mockStudentOne = {
  enablements: [{ product: { short_name: 'active_membership' } }],
  enrolled: true,
  first_name: 'John',
  grade_list_id: 1,
  id: '123',
  last_name: 'Doe',
  student_user_id: '123',
  user_id: '123',
  uuid: '123',
};

const mockStudentTwo = {
  enablements: [],
  enrolled: true,
  first_name: 'Jane',
  grade_list_id: 1,
  id: '321',
  last_name: 'Doe',
  student_user_id: '321',
  user_id: '321',
  uuid: '321',
};

const mockStudentThree = {
  enablements: [{ product: { short_name: 'foo' } }],
  enrolled: true,
  first_name: 'Jane',
  grade_list_id: 1,
  id: '321',
  last_name: 'Doe',
  student_user_id: '321',
  user_id: '321',
  uuid: '321',
};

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
    students: [mockStudentOne, mockStudentTwo, mockStudentThree],
    token: null,
  },
};

describe('isFreemiumByDeactivation', () => {
  it('returns false for a user with no students', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.students = [];
    expect(isFreemiumByDeactivation(userContext)).toEqual(false);
  });

  it('returns false for a user without one_on_one_membership product_state', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'foo';
    expect(isFreemiumByDeactivation(userContext)).toEqual(false);
  });

  it('returns false for a user with no students', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'foo';
    userContext.user.students = null;
    expect(isFreemiumByDeactivation(userContext)).toEqual(false);
  });

  it('returns false if product_state is one_on_one_membership and any student has active_membership enablement', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    expect(isFreemiumByDeactivation(userContext)).toEqual(false);
  });

  it('returns true', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.students = [mockStudentTwo, mockStudentThree];
    expect(isFreemiumByDeactivation(userContext)).toEqual(true);
  });
});

describe('isFreemiumByProductState', () => {
  it('returns false for a user with no students', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.students = [];
    expect(isFreemiumByProductState(userContext)).toEqual(false);
  });

  it('returns false with an invalid freemium product_states', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'foo';
    expect(isFreemiumByProductState(userContext)).toEqual(false);
  });

  it('returns false with an undefined product_state', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = undefined;
    expect(isFreemiumByProductState(userContext)).toEqual(false);
  });

  it('returns true with when product_state is free_class', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'free_class';
    expect(isFreemiumByProductState(userContext)).toEqual(true);
  });
});

describe('buildNavigationCmsQuery', () => {
  it('returns member for a learning member', () => {
    expect(getUserType(mockUserContext)).toEqual('member');
  });

  it('returns freemium for a freemium user when product_state is free_class', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'free_class';
    expect(getUserType(userContext)).toEqual('freemium');
  });

  it('returns freemium for a deactivated freemium user', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.students = [mockStudentTwo, mockStudentThree];
    expect(getUserType(userContext)).toEqual('freemium');
  });

  it('returns student for a student', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'foo';
    userContext.user.entity.role = 'student';
    expect(getUserType(userContext)).toEqual('student');
  });

  it('returns client for a client', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'foo';
    expect(getUserType(userContext)).toEqual('client');
  });

  it('returns none for an unknown user', () => {
    const userContext = JSON.parse(JSON.stringify(mockUserContext));
    userContext.user.entity.product_state = 'foo';
    userContext.user.entity.is_client = false;
    expect(getUserType(userContext)).toEqual('none');
  });
});
