import fetchTodosTimeslots from './fetch-todos-timeslots';
import { apiFetch } from '@nrdy-marketing-engine/api-fetch';

jest.mock('@nrdy-marketing-engine/api-fetch', () => ({
  apiFetch: jest.fn(() => Promise.resolve({ data: {} })),
}));

jest.mock('./timezones', () => ({
  tzWithAtSymbol: () => 'America@Los_Angeles',
}));

describe('fetchTodosTimeslots', () => {
  it('calls apiFetch with the fully-qualified url as a full_path param', () => {
    fetchTodosTimeslots();

    expect(apiFetch).toHaveBeenCalledWith('/v1/todos/me/timeslots?tz=America@Los_Angeles');
  });
});
