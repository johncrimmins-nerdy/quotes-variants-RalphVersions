export interface Collateral {
  cover: {
    alt?: string;
    url: string;
  };
  link: string;
  subject: string;
}

export interface MembershipPlan {
  checkmarks: {
    content: string;
  }[];
  collateralUrl: string;
  currency: 'USD' | 'CAD' | 'GBP' | 'EUR';
  discount?: string;
  eyebrow?: string;
  heading: string;
  itemCatalogId: string;
  period: string;
  price: string;
  priceBeforeDiscount?: string;
  quoteId?: string;
  recommended?: boolean;
  subheading?: string;
}
