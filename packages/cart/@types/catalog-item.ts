export type CurrencyCode = 'USD' | 'GBP' | 'CAD';

export interface CatalogItem {
  commodity_type: string;
  description: string;
  description_formatted?: string;
  duration_seconds: number;
  entitlements: {
    configuration: {
      number_of_hours?: number;
      rate_type_id?: number;
    };
    currency_code: CurrencyCode;
    description: string;
    grace_period_days?: number;
    list_price_cents?: number;
    name: string;
    requires_student: boolean;
    type: 'tutoring_hours' | 'catalog_access' | '';
  }[];
  id: string;
  item_type: string;
  item_type_id: string;
  links: {
    buy_now?: string;
    catalog?: string;
    details_page?: string;
    preview?: string;
  };
  list_price: {
    amount: number;
    currency_code: string;
    formatted: string;
  };
  name: string;
  price_cents: number;
  price_in_description_formatted?: boolean;
  quoted_price_cents?: number;
  recommended_price_cents?: number;
  subject_id: number;
  subscription: {
    contract_duration_periods: number;
    duration: number | string;
    duration_unit: 'month' | 'year';
    renews: boolean;
  };
}
