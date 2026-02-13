import { UserContextInterface, UserCtx } from '@nrdy-marketing-engine/server/src/user/context';
import { render } from '@testing-library/react';
import MembershipNavbar from './membership-navbar';

describe('MembershipNavbar', () => {
  it('should render successfully', () => {
    const student: UserContextInterface['user']['students'][0] = {
      avatar_url: 'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
      client: 'client',
      email: 'email',
      enablements: [
        {
          product: {
            short_name: 'active_membership',
          },
        },
      ],
      enrolled: true,
      first_name: 'first_name',
      grade_list_id: 1,
      last_name: 'last_name',
      student_user_id: 'student_user_id',
      user_id: 'user_id',
      uuid: 'uuid',
    };

    const { getByText } = render(
      <UserCtx.Provider
        value={{
          clientID: '',
          user: {
            students: [student],
            token: {} as any,
            entity: {
              is_client: true,
              role: 'student',
              product_state: 'one_on_one_membership',
            } as any,
          },
        }}
      >
        <MembershipNavbar />
      </UserCtx.Provider>
    );
    expect(getByText('How Memberships Work')).toBeInTheDocument();
  });
});
