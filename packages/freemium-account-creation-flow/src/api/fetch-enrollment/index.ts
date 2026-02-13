import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { Enrollment } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/enrollment';

const fetchEnrollment = async (item: string, token?: string) =>
  apiFetch<Enrollment>(`/v1/items/${item}`, { token });

export default fetchEnrollment;
