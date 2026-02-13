import { CatalogItem, CurrencyCode } from './catalog-item';

interface QuoteCatalogItem extends CatalogItem {
  currency_code: CurrencyCode;
  item_id: string;
  list_price_cents: number;
  promotions?: {
    ends_at: string;
    name: string;
    promtion_id: string;
    starts_at: string;
  }[];
  quoted_price_cents: number;
  recommended_price_cents: number;
}

export interface QuoteItem {
  collateral_url?: string;
  created_at: string;
  created_by: string;
  customer_email?: string;
  customer_first_name?: string;
  customer_id: string;
  customer_last_name?: string;
  customer_type: string;
  description?: string;
  email_sent_at: string;
  ends_at: string;
  id: string;
  item_id: string;
  items: QuoteCatalogItem[];
  jurisdiction_id: number;
  name: string;
  notification_ids: string[];
  number_of_payments: number;
  price_lock_ends_at?: string;
  price_lock_starts_at?: string;
  status: string;
  updated_at: string;
  updated_by: string;
}
