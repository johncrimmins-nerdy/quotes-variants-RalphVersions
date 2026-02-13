import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import type { Lead, LeadStudent, Subject } from '@nrdy-marketing-engine/cart/@types/me';

const LEADS_HUB_QUERY = `
  query GetLeadDetails($leadId: ID!) {
    getLeadV2(id: $leadId) {
      id
      firstName
      lastName
      callCenter { audience }
      students {
        firstName
        lastName
        placements { displayName subjects }
      }
    }
  }
`;

interface LeadsHubPlacement {
  displayName: string;
  subjects: string[];
}

interface LeadsHubStudent {
  firstName: string;
  lastName: string;
  placements: LeadsHubPlacement[];
}

interface LeadsHubLead {
  callCenter?: { audience: string };
  firstName: string;
  id: string;
  lastName: string;
  students: LeadsHubStudent[];
}

interface LeadsHubResponse {
  data: {
    getLeadV2: LeadsHubLead;
  };
}

const mapStudents = (students: LeadsHubStudent[]): LeadStudent[] =>
  students?.map((student) => {
    const subjects: Subject[] =
      student.placements?.flatMap((placement) =>
        placement.subjects?.map((subjectName) => ({
          display_name: subjectName,
          id: 0,
          name: subjectName,
        }))
      ) || [];

    return {
      first_name: student.firstName,
      last_name: student.lastName,
      subjects,
    } as LeadStudent;
  }) || [];

const mapLeadsHubResponseToLead = (leadsHubLead: LeadsHubLead): Lead =>
  ({
    first_name: leadsHubLead.firstName,
    id: leadsHubLead.id,
    last_name: leadsHubLead.lastName,
    sales_nugget_attributes: leadsHubLead.callCenter?.audience
      ? { audience: leadsHubLead.callCenter.audience }
      : undefined,
    students: mapStudents(leadsHubLead.students),
    subjects: [],
    uuid: leadsHubLead.id,
  } as Lead);

const fetchLeadFromLeadsHub = async (leadId: string, token: string): Promise<Lead> => {
  const response = await apiFetch<LeadsHubResponse>('/graphql', {
    body: JSON.stringify({
      query: LEADS_HUB_QUERY,
      variables: { leadId },
    }),
    method: 'POST',
    token,
  });

  return mapLeadsHubResponseToLead(response.data.getLeadV2);
};

export default fetchLeadFromLeadsHub;
export { mapLeadsHubResponseToLead, mapStudents };
