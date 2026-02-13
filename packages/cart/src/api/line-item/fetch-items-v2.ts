import { CatalogItem } from '@nrdy-marketing-engine/cart/@types/catalog-item';
import { QuoteItem } from '@nrdy-marketing-engine/cart/@types/quote-item';
import { MembershipPlan } from '@nrdy-marketing-engine/price-card/src/types';

export const SUPPORTED_LOCALES = ['en-US', 'en-CA', 'fr-CA'];

type SubscriptionPlan = {
  catalog: CatalogItem;
  quote: QuoteItem;
};

export const getEyebrowLabel = (catalog: CatalogItem) => {
  if (catalog.subscription.contract_duration_periods !== 1) {
    return `${catalog.subscription.contract_duration_periods} months`;
  }
  return '';
};

export const formatCurrency = (cents: number, currency?: string, decimal?: number) => {
  const value = cents / 100;
  let fraction = decimal ? decimal : 0;
  if (value % 1 !== 0) fraction = 2;
  if (!currency)
    return value.toLocaleString(SUPPORTED_LOCALES, {
      maximumFractionDigits: fraction,
      minimumFractionDigits: fraction,
    });
  return new Intl.NumberFormat(SUPPORTED_LOCALES, {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: fraction,
    minimumFractionDigits: fraction,
  }).format(value);
};

export const getSubscriptionItems = (
  catalogs: CatalogItem[],
  quotes: QuoteItem[]
): SubscriptionPlan[] => {
  const result = [];
  catalogs.forEach((catalog, index) => {
    if (catalog && catalog?.commodity_type === 'subscription') {
      result.push({ catalog, quote: quotes[index] });
    }
  });
  return result;
};

export const getDiscount = ({ quote }: SubscriptionPlan) => {
  const { quoted_price_cents, list_price_cents: quote_list_price_cents } = quote?.items?.[0] ?? {};
  const hasDiscount = quote_list_price_cents !== quoted_price_cents;

  if (!hasDiscount) return '';

  const percentOff =
    Math.round(
      ((quote_list_price_cents - quoted_price_cents) / quote_list_price_cents) * 100
    ).toString() + '%';
  return percentOff;
};

export const toMembershipPlan = ({ catalog, quote }: SubscriptionPlan): MembershipPlan => {
  const {
    quoted_price_cents,
    currency_code,
    list_price_cents: quote_list_price_cents,
  } = quote?.items?.[0] ?? {};
  const { list_price_cents, currency_code: catalog_currency_code } =
    catalog?.entitlements?.[0] ?? {};

  const price = quoted_price_cents ?? list_price_cents;
  const currency = currency_code ?? catalog_currency_code;
  const discount = quote?.items?.length ? getDiscount({ catalog, quote }) : '';
  const priceBeforeDiscount = quote?.items?.length
    ? formatCurrency(quote_list_price_cents, currency, 2)
    : '';

  const tutoringHours =
    catalog?.entitlements?.find((entitlement) => entitlement?.type === 'tutoring_hours')
      .configuration?.number_of_hours ?? 0;

  return {
    collateralUrl: quote?.collateral_url,
    eyebrow: getEyebrowLabel(catalog),
    heading: `${tutoringHours} tutoring hours`,
    subheading: `per ${catalog.subscription.duration_unit}`,
    price: formatCurrency(price),
    currency,
    checkmarks: [],
    priceBeforeDiscount: priceBeforeDiscount,
    discount: discount,
    period: catalog.subscription.duration_unit,
    itemCatalogId: quote.id,
    quoteId: quote.id,
  };
};
