import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import createStudent from './create-student';

jest.mock('@nrdy-marketing-engine/api-fetch', () => ({
  apiFetch: jest.fn(() => Promise.resolve({ data: 'data' })),
}));

describe('createStudent', () => {
  it('should call apiFetch', async () => {
    await expect(
      createStudent({ email: 'email', firstName: 'firstName', lastName: 'lastName', uuid: 'uuid' })
    ).resolves.toBe('data');

    expect(apiFetch).toHaveBeenCalledWith('/vtwa/v5/clients/uuid/students', {
      method: 'POST',
      body: JSON.stringify({
        first_name: 'firstName',
        last_name: '',
        email: 'email',
        grade_list_id: '20',
      }),
    });
  });
});
