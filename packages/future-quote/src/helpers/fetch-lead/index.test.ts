import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import fetchLeadFromLeadsHub from './fetch-lead-from-leads-hub';
import fetchLead from './index';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
jest.mock('./fetch-lead-from-leads-hub');

const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;
const mockFetchLeadFromLeadsHub = fetchLeadFromLeadsHub as jest.MockedFunction<
  typeof fetchLeadFromLeadsHub
>;

describe('fetchLead', () => {
  const mockLead = {
    first_name: 'John',
    id: 'test-id',
    last_name: 'Doe',
    uuid: 'test-uuid',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('when leadId is missing', () => {
    it('returns undefined', async () => {
      const result = await fetchLead('', 'test-token');
      expect(result).toBeUndefined();
    });
  });

  describe('when token is missing', () => {
    it('returns undefined', async () => {
      const result = await fetchLead('test-lead-id', '');
      expect(result).toBeUndefined();
    });
  });

  describe('when leadId is a Mongo ObjectId', () => {
    it('calls fetchLeadFromLeadsHub', async () => {
      mockFetchLeadFromLeadsHub.mockResolvedValue(mockLead as any);

      await fetchLead('69419eb133b19f94e95a2b58', 'test-token');

      expect(mockFetchLeadFromLeadsHub).toHaveBeenCalledWith(
        '69419eb133b19f94e95a2b58',
        'test-token'
      );
      expect(mockApiFetch).not.toHaveBeenCalled();
    });

    it('returns the lead from Leads Hub', async () => {
      mockFetchLeadFromLeadsHub.mockResolvedValue(mockLead as any);

      const result = await fetchLead('69419eb133b19f94e95a2b58', 'test-token');

      expect(result).toEqual(mockLead);
    });
  });

  describe('when leadId is a legacy UUID', () => {
    it('calls VTWA API', async () => {
      mockApiFetch.mockResolvedValue(mockLead);

      await fetchLead('3e79b0df-2650-4414-bc06-f60278ee4b50', 'test-token');

      expect(mockApiFetch).toHaveBeenCalledWith(
        '/vtwa/v5/leads/3e79b0df-2650-4414-bc06-f60278ee4b50',
        { token: 'test-token' }
      );
      expect(mockFetchLeadFromLeadsHub).not.toHaveBeenCalled();
    });

    it('returns the lead from VTWA', async () => {
      mockApiFetch.mockResolvedValue(mockLead);

      const result = await fetchLead('3e79b0df-2650-4414-bc06-f60278ee4b50', 'test-token');

      expect(result).toEqual(mockLead);
    });
  });

  describe('when leadId is a numeric ID', () => {
    it('calls VTWA API', async () => {
      mockApiFetch.mockResolvedValue(mockLead);

      await fetchLead('12345', 'test-token');

      expect(mockApiFetch).toHaveBeenCalledWith('/vtwa/v5/leads/12345', { token: 'test-token' });
      expect(mockFetchLeadFromLeadsHub).not.toHaveBeenCalled();
    });
  });
});
