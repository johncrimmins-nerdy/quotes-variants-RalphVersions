interface StudentUserDataJurisdictionLocation {
  city: string;
  client_phone_number: string;
  country_code: string;
  id: number;
  lat: number;
  lon: number;
  name: string;
  state: string;
  timezone: string;
  tutor_phone_number: string;
  zip: string;
}

interface StudentUserDataJurisdiction {
  client_phone_number: string;
  email: string;
  id: number;
  location: StudentUserDataJurisdictionLocation;
  name: string;
  timezone: string;
}

interface StudentUserData {
  email: string;
  first_name: string;
  id: number;
  is_client: boolean;
  is_student: boolean;
  is_tutor: boolean;
  jurisdiction: StudentUserDataJurisdiction;
  last_name: string;
  timezone: string;
  uid: string;
}

export interface StudentData {
  client_id: number;
  contact_id: number;
  created_at: string;
  data_warning?: string;
  email: string;
  first_name: string;
  gender_id: number;
  grade_list_id: number;
  has_active_assignment: boolean;
  has_active_placement: boolean;
  id: number;
  is_active: boolean;
  jurisdiction_id: number;
  jurisdiction_pinned: boolean;
  last_name: string;
  location_id: number;
  meeting_address?: string;
  notes?: string;
  school: string;
  starting_date?: string;
  starting_grade_list_id: string;
  timezone: string;
  updated_at: string;
  user: StudentUserData;
  uuid: string;
  weekly_schedule_id?: string;
}

export type StudentDataResponse = StudentData[];
