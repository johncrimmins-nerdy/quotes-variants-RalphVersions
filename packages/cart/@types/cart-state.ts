import { CreditCardInfo } from '@nrdy-marketing-engine/payment-forms';
import { CatalogItem } from './catalog-item';
import { UserContract } from './contract';

export type AllowedCountryCode = 'US' | 'CA' | 'GB';
export type AllowedCurrencyCode = 'USD' | 'CAD' | 'GBP';

export interface Client {
  clientId?: string;
  countryCode?: AllowedCountryCode;
  email: string;
  firstName?: string;
  hasMembership?: boolean;
  id?: string;
  jurisdictionId?: number;
  lastName?: string;
  lead_uuid?: string;
  password?: string;
  uuid?: string;
}

export interface PromoCode {
  code: string;
  id: string;
  name: string;
}
export interface CartType {
  id: string;
  promo_codes: PromoCode[];
  status: string;
}

export interface LineItem {
  external_id: string;
  final_price_cents: number;
  id: string;
  original_price_cents: number;
  promotions: PromoCode[];
}

export interface LineItemResponse {
  cart_id?: string;
  created_at?: string;
  created_by?: string;
  error_codes?: any;
  errors?: any;
  external_id: string;
  final_price_cents: number;
  id: string;
  is_valid?: boolean;
  original_price_cents?: number;
  price_cents?: number;
  promotions: PromoCode[];
  quote_id?: string;
  student?: {
    email?: string;
    id?: string;
    name?: string;
  };
  updated_at?: string;
  updated_by?: string;
}

export interface CartState {
  agreeToTerms?: boolean;
  cart?: CartType;
  cartId?: string;
  cartJurisdictionId?: number;
  cartPrice?: number;
  catalogItem?: CatalogItem;
  client?: Client;
  contracts?: UserContract[];
  creditCardInfo?: CreditCardInfo;
  lineItems?: LineItem[];
  paymentMethod?: 'creditCard' | 'paypal';
  phoneNumber?: string;
  promoCode?: string;
  zipCode?: string;
}
