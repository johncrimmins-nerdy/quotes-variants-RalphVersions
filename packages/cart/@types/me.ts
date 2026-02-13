export interface MeEntity {
  avatar_url: string;
  can_impersonate: boolean;
  client_id: string;
  client_uuid: string;
  display_name: string;
  email: string;
  first_name: string;
  id: string;
  is_anonymous: boolean;
  is_client: boolean;
  jurisdiction_id: number;
  lab_user_type: number;
  last_name: string;
  login: string;
  product_state: string;
  recruitment_link: string;
  role: string;
  teacher_uuid: string;
  token: string;
  tutor_id: string;
  tutor_uuid: string;
  updated_at: string;
}

export interface Enablement {
  product: {
    short_name: string;
  };
}

export interface Token {
  raw: string;
  roles: string[];
  user_id: string;
}

export interface Student {
  avatar_url?: string;
  client?: { id: string; uuid: string };
  email?: string;
  enablements: Enablement[];
  enrolled: boolean;
  first_name: string;
  grade_list_id: number;
  id: string;
  last_name: string;
  student_user_id: string;
  user_id: string;
  uuid: string;
}
export interface Me {
  entity: MeEntity;
  students: Student[];
  token: Token;
}

export interface Subject {
  display_name: string;
  id: number;
  name: string;
}

export interface LeadStudent extends Student {
  subjects: Subject[];
}

export interface Lead extends MeEntity {
  client?: {
    uuid: string;
  };
  jurisdiction?: {
    id: number;
  };
  sales_nugget_attributes?: {
    audience: string;
  };
  students: LeadStudent[];
  subjects: Subject[];
  uuid: string;
}
