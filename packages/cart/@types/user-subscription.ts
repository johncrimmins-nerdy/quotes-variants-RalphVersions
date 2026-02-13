type EntitlementConfiguration = {
  number_of_hours?: number;
  product_id?: string;
  rate_type_id?: number;
  subject_ids?: boolean;
  tag?: string;
  tutor_flags?: boolean;
};

type UserSubscriptionEntitlement = {
  configuration: EntitlementConfiguration;
  currency_code: string;
  description: string;
  grace_period_days: number;
  list_price_cents: number;
  name: string;
  requires_student: boolean;
  type: string;
};

type UserSubscriptionContract = {
  duration_periods: number;
  end_date: string;
  periods_remaining: number;
  renews: boolean;
};

type UserSubscriptionProgram = {
  billing_attempt_frequency_days: number;
  billing_attempts_before_expiry: number;
  category: string;
  created_at: string;
  created_by: string;
  description: string;
  end_date: string;
  id: string;
  max_billing_attempts: number;
  name: string;
  start_date: string;
  subscriber_type: string;
  updated_at: string;
  updated_by: string;
};

export interface UserSubscription {
  billing_cycle: number;
  billing_day: number;
  billing_frequency: number;
  billing_frequency_unit: string;
  billing_period_end_date: string;
  billing_period_start_date: string;
  client_uuid: string;
  contract: UserSubscriptionContract;
  created_at: string;
  created_by: string;
  credit_id?: string | number;
  currency_code: string;
  entitlements: UserSubscriptionEntitlement[];
  external_info?: string;
  failed_billing_attempts?: any[];
  id: string;
  item_id: string;
  name: string;
  next_billing_date: string;
  paused_periods: number;
  paused_periods_used?: number;
  promotions?: any;
  purchase_id: string;
  purchase_price_cents: number;
  renews: boolean;
  resume_date?: string;
  retry_owner?: string;
  status: string;
  subscribe_reason?: string;
  subscribed_at: string;
  subscriber_type: string;
  subscriber_uuid: string;
  subscription_program: UserSubscriptionProgram;
  subscription_program_id: string;
  unsubscribed_at?: string;
  updated_at: string;
  updated_by: string;
  user_uid: string;
}

export type UserSubscriptionResponse = UserSubscription[];
