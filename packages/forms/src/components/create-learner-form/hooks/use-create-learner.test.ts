import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { renderHook } from '@testing-library/react';
import useCreateLearner from './use-create-learner';

jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('useCreateLearner', () => {
  describe('when the clientID is defined', () => {
    beforeEach(() => {
      mockUseUserContext.mockReturnValue({ clientID: '123' } as any);
    });

    it('calls apiFetch with the correct arguments when mutate is called', () => {
      const { result } = renderHook(() => useCreateLearner());

      result.current.trigger({ first_name: 'John', grade_list_id: '1', last_name: 'Doe' });

      expect(mockApiFetch).toHaveBeenCalledWith('/vtwa/v5/clients/123/students', {
        body: JSON.stringify({ first_name: 'John', grade_list_id: '1', last_name: 'Doe' }),
        method: 'POST',
      });
    });
  });

  describe('when the clientID is undefined', () => {
    beforeEach(() => {
      mockUseUserContext.mockReturnValue({ clientID: undefined } as any);
    });

    it('returns a mutation object', () => {
      renderHook(() => useCreateLearner());
    });
  });
});
