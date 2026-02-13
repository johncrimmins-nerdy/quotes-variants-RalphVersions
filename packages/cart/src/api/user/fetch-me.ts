import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { ApiFetchError } from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { Me } from '../../../@types/me';

const FETCH_ME_PARAMS = 'include_entity=true&include_students=true&bypass_user_cache=true';

const fetchMe = (): Promise<Me> =>
  apiFetch<Me>(`/v1/users/me?${FETCH_ME_PARAMS}`).catch((err) => {
    if (err instanceof ApiFetchError && err.response.status.toString().startsWith('4')) {
      return null;
    }
    throw err;
  });

export default fetchMe;
