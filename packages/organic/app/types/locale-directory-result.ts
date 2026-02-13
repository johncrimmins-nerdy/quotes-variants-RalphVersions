interface LocaleDirectoryResult {
  country_code2: string;
  dash: string;
  display: string;
  enable_subject_pages?: boolean;
  id: number;
  locale_name: string;
  location_short_name: string;
  name_with_state: string;
  phone_number: string;
  ppc_phone_number: string;
  short_name: string;
  should_index?: boolean;
  show_state?: boolean;
  state: string;
  state_data: any;
  suburb?: boolean;
  suburb_id?: number;
}

export type { LocaleDirectoryResult };
