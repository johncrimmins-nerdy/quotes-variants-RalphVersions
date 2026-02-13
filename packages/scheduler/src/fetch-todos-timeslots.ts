import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { TodoTimeSlot } from '../@types/schema';
import { tzWithAtSymbol } from './timezones';

const buildTimeslotsUrl = () => `/v1/todos/me/timeslots?tz=${tzWithAtSymbol()}`;

const fetchTodosTimeslots = (): Promise<TodoTimeSlot[]> => {
  const url = buildTimeslotsUrl();

  return apiFetch(url).then((data) => data);
};

export default fetchTodosTimeslots;
