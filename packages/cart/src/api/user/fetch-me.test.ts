import fetch from 'jest-fetch-mock';
import fetchMe from './fetch-me';

process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

const meResponse = {
  token: {
    user_id: '123',
    roles: ['student'],
    raw: 'abc',
  },
  entity: {
    id: '123',
    display_name: 'Test User',
    first_name: 'Test',
    last_name: 'User',
    email: 'test@example.com',
    login: '',
    role: 'student',
    is_client: false,
    client_id: '',
    client_uuid: '',
    tutor_id: '',
    tutor_uuid: '',
    teacher_uuid: '',
    product_state: 'active',
    updated_at: '2021-01-01T00:00:00.000Z',
    is_anonymous: false,
    token: '',
    avatar_url: '',
    recruitment_link: '',
    can_impersonate: false,
    jurisdiction_id: '',
    lab_user_type: 0,
  },
};

describe('fetchMe', () => {
  it('fetchs user info', async () => {
    fetch.mockResponseOnce(JSON.stringify(meResponse));

    await fetchMe();
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/v1/users/me?include_entity=true&include_students=true&bypass_user_cache=true',
      {
        credentials: 'include',
        mode: 'cors',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'x-vt-requestid': expect.anything(),
        },
      }
    );
  });

  it('returns null in the event of a 403', async () => {
    fetch.mockResponseOnce('', { status: 403 });
    expect(await fetchMe()).toBeNull();
  });

  it('rethrows other errors', async () => {
    fetch.mockResponseOnce('', { status: 500 });
    await expect(fetchMe()).rejects.toThrow();
  });
});
