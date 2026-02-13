import { transformMeToClient } from './create-account';

jest.mock('./fetch-me');

describe('transformMeToClient', () => {
  it('client with a membership', () => {
    const me = {
      entity: {
        client_uuid: 'uuid',
        email: 'email',
        first_name: 'firstName',
        last_name: 'lastName',
        is_client: true,
        jurisdiction_id: '1',
        students: [
          {
            id: 'id',
            enablements: null,
          },
          {
            id: 'id',
            enablements: [{ product: { short_name: 'active_membership' } }],
          },
        ],
      },
    } as any;

    expect(transformMeToClient(me)).toEqual({
      uuid: 'uuid',
      email: 'email',
      firstName: 'firstName',
      lastName: 'lastName',
      hasMembership: false,
      jurisdictionId: '1',
      id: undefined,
      countryCode: 'US',
    });
  });

  it('client without a membership', () => {
    const me = {
      entity: {
        client_uuid: 'uuid',
        email: 'email',
        first_name: 'firstName',
        last_name: 'lastName',
        is_client: true,
        jurisdiction_id: 1,
        students: [
          {
            id: 'id',
            enablements: null,
          },
          {
            id: 'id',
            enablements: null,
          },
        ],
      },
    } as any;

    expect(transformMeToClient(me)).toEqual({
      uuid: 'uuid',
      email: 'email',
      firstName: 'firstName',
      lastName: 'lastName',
      hasMembership: false,
      jurisdictionId: 1,
      id: undefined,
      countryCode: 'US',
    });
  });
});
