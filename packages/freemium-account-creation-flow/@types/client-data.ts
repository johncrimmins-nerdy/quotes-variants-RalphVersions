export interface ClientData {
  account_active?: boolean;
  address?: {
    address1: string;
    address2: any;
    address3: any;
    address_type: any;
    city: string;
    country: string;
    id: number;
    is_primary: boolean;
    lat: string;
    long: string;
    state: string;
    type: any;
    zip: string;
  };
  balance?: number;
  can_use_instant_tutoring?: boolean;
  contact?: {
    id: string;
    uuid: string;
  };
  creditable_instant_trial_mins?: number;
  dialer_consent_valid?: boolean;
  email: string;
  first_name: string;
  has_low_balance?: boolean;
  id: number;
  jurisdiction?: {
    client_phone_number: string;
    client_phone_number_intl: string;
    id: number;
    location: {
      country_code2: string;
      id: number;
    };
    name: string;
    tz_name: string;
  };
  language?: {
    id: number;
    iso_code: string;
    name: string;
  };
  last_name: string;
  manager?: {
    first_name: string;
    id: string;
    last_name: string;
    user_id: string;
  };
  name_parent?: string;
  needs_a_tutor?: boolean;
  pending_tos_url?: string;
  phone_numbers: {
    contactable_id: number;
    contactable_type: string;
    id: number;
    sms_allowed?: boolean;
    sort_order: number;
    updated_at: string;
    value: string;
  }[];
  product_state?: string;
  public_pay_link?: string;
  purchase_types: string[];
  record_call?: boolean;
  referral_link?: string;
  sales_group_list: string[];
  secondary_email?: string;
  sms_allowed?: boolean;
  students: {
    client?: {
      id: string;
      uuid: string;
    };
    display_name: string;
    email: string;
    first_name: string;
    grade_list_id: number;
    id: string;
    is_active?: boolean;
    last_name: string;
    user_id: string;
    user_uid: string;
    uuid: string;
  }[];
  timezone?: string;
  user_id: number;
  user_uid: string;
  uuid: string;
}
