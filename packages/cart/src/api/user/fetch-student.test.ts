import fetch from 'jest-fetch-mock';
import fetchStudent from './fetch-student';

process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

const mockClientUuid = 'client-uuid';

const studentsResponse = {
  data: {
    students: [
      {
        uuid: 'student-uuid',
        first_name: 'Test',
        last_name: 'User',
        email: '',
      },
    ],
  },
};

describe('fetchStudent', () => {
  it('fetchs student info', async () => {
    fetch.mockResponseOnce(JSON.stringify(studentsResponse));

    const student = await fetchStudent(mockClientUuid);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/vtwa/v5/clients/client-uuid/students',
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
    expect(student).toEqual(studentsResponse.data);
  });
});
