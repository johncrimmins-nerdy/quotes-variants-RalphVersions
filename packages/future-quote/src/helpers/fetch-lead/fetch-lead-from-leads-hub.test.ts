import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import fetchLeadFromLeadsHub, {
  mapLeadsHubResponseToLead,
  mapStudents,
} from './fetch-lead-from-leads-hub';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');

const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('fetchLeadFromLeadsHub', () => {
  const mockLeadsHubResponse = {
    data: {
      getLeadV2: {
        callCenter: { audience: 'k12' },
        firstName: 'John',
        id: '69419eb133b19f94e95a2b58',
        lastName: 'Doe',
        students: [
          {
            firstName: 'Jane',
            lastName: 'Doe',
            placements: [{ displayName: 'Math Tutoring', subjects: ['Algebra', 'Geometry'] }],
          },
        ],
      },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls apiFetch with correct GraphQL query and variables', async () => {
    mockApiFetch.mockResolvedValue(mockLeadsHubResponse);

    await fetchLeadFromLeadsHub('69419eb133b19f94e95a2b58', 'test-token');

    expect(mockApiFetch).toHaveBeenCalledWith('/graphql', {
      body: expect.stringContaining('getLeadV2'),
      method: 'POST',
      token: 'test-token',
    });

    const callArgs = mockApiFetch.mock.calls[0][1];
    const body = JSON.parse(callArgs.body as string);
    expect(body.variables).toEqual({ leadId: '69419eb133b19f94e95a2b58' });
  });

  it('returns mapped Lead object', async () => {
    mockApiFetch.mockResolvedValue(mockLeadsHubResponse);

    const result = await fetchLeadFromLeadsHub('69419eb133b19f94e95a2b58', 'test-token');

    expect(result).toMatchObject({
      first_name: 'John',
      id: '69419eb133b19f94e95a2b58',
      last_name: 'Doe',
      sales_nugget_attributes: { audience: 'k12' },
      uuid: '69419eb133b19f94e95a2b58',
    });
  });
});

describe('mapLeadsHubResponseToLead', () => {
  it('maps basic lead fields correctly', () => {
    const leadsHubLead = {
      callCenter: { audience: 'k12' },
      firstName: 'John',
      id: '69419eb133b19f94e95a2b58',
      lastName: 'Doe',
      students: [],
    };

    const result = mapLeadsHubResponseToLead(leadsHubLead);

    expect(result.id).toBe('69419eb133b19f94e95a2b58');
    expect(result.uuid).toBe('69419eb133b19f94e95a2b58');
    expect(result.first_name).toBe('John');
    expect(result.last_name).toBe('Doe');
    expect(result.sales_nugget_attributes).toEqual({ audience: 'k12' });
  });

  it('handles missing callCenter gracefully', () => {
    const leadsHubLead = {
      firstName: 'John',
      id: '69419eb133b19f94e95a2b58',
      lastName: 'Doe',
      students: [],
    };

    const result = mapLeadsHubResponseToLead(leadsHubLead);

    expect(result.sales_nugget_attributes).toBeUndefined();
  });
});

describe('mapStudents', () => {
  it('maps students with placements to LeadStudent format', () => {
    const students = [
      {
        firstName: 'Jane',
        lastName: 'Doe',
        placements: [{ displayName: 'Math', subjects: ['Algebra', 'Geometry'] }],
      },
    ];

    const result = mapStudents(students);

    expect(result).toHaveLength(1);
    expect(result[0].first_name).toBe('Jane');
    expect(result[0].last_name).toBe('Doe');
    expect(result[0].subjects).toHaveLength(2);
    expect(result[0].subjects[0].display_name).toBe('Algebra');
    expect(result[0].subjects[1].display_name).toBe('Geometry');
  });

  it('handles empty placements array', () => {
    const students = [{ firstName: 'Jane', lastName: 'Doe', placements: [] }];

    const result = mapStudents(students);

    expect(result[0].subjects).toEqual([]);
  });

  it('handles undefined students', () => {
    const result = mapStudents(undefined);

    expect(result).toEqual([]);
  });

  it('handles multiple students with multiple placements', () => {
    const students = [
      {
        firstName: 'Jane',
        lastName: 'Doe',
        placements: [
          { displayName: 'Math', subjects: ['Algebra'] },
          { displayName: 'Science', subjects: ['Physics'] },
        ],
      },
      {
        firstName: 'Jack',
        lastName: 'Doe',
        placements: [{ displayName: 'English', subjects: ['Literature'] }],
      },
    ];

    const result = mapStudents(students);

    expect(result).toHaveLength(2);
    expect(result[0].subjects).toHaveLength(2);
    expect(result[1].subjects).toHaveLength(1);
  });
});
