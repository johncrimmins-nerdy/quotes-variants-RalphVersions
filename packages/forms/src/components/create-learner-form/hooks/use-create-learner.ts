import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { Learner } from '@nrdy-marketing-engine/forms/@types/learner';
import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import useSWRMutation from 'swr/mutation';

const useCreateLearner = () => {
  const { clientID } = useUserContext();
  const fetchPath = clientID ? `/vtwa/v5/clients/${clientID}/students` : '';

  return useSWRMutation(fetchPath, (path, { arg }: { arg: Learner }) =>
    apiFetch(path, {
      body: JSON.stringify({ ...arg }),
      method: 'POST',
    })
  );
};

export default useCreateLearner;
