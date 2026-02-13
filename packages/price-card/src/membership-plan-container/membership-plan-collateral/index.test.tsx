import { render } from '@testing-library/react';
import MembershipPlanCollateral, { getDefaultCollateral } from '.';
import { Collateral, MembershipPlan } from '../../types';

const quotes: MembershipPlan[] = [
  {
    checkmarks: [],
    collateralUrl:
      'https://vt-emails-assets.varsitytutors.com/about/K6/Varsity+Tutors+6-12+Tutoring.pdf',
    currency: 'USD',
    discount: '',
    eyebrow: '',
    heading: '4 tutoring hours',
    itemCatalogId: '50bca611-93a0-494c-85ac-b56058be004c',
    period: 'month',
    price: '309',
    priceBeforeDiscount: '$309.00',
    quoteId: '50bca611-93a0-494c-85ac-b56058be004c',
    subheading: 'per month',
  },
];

const lead = {
  id: '1',
  students: [
    {
      subjects: [
        {
          display_name: 'ACT',
          id: 40,
          name: 'ACT',
        },
        {
          display_name: 'Study Skills and Organization',
          id: 119,
          name: 'Study Skills And Organization',
        },
      ],
    },
  ],
} as any;

const collateral: Collateral = {
  subject: 'Explore Our Tutoring',
  cover: {
    alt: null,
    url: 'https://llt.imgix.net/v1/1699651596-collateral_fallback.png',
  },
  link: 'https://www.varsitytutors.com/test_prep-tutors',
};

describe('CollateralSection component', () => {
  test('renders without errors', () => {
    const { container } = render(
      <MembershipPlanCollateral collateral={collateral} lead={lead} quotes={quotes} />
    );
    expect(container).toMatchSnapshot();
  });

  describe('Default collateral', () => {
    test('Correctly sets default collateral data for two subjects and a lead', () => {
      const defaultCollateral = getDefaultCollateral(collateral, quotes, lead);
      expect(defaultCollateral).toMatchObject({
        cover: {
          url: 'https://llt.imgix.net/v1/1699651596-collateral_fallback.png',
        },
        link: 'https://vt-emails-assets.varsitytutors.com/about/K6/Varsity+Tutors+6-12+Tutoring.pdf',
        subject: 'Explore Our Tutoring',
      });
    });

    test('Correctly changes subject when only one subject is present', () => {
      const newLead = { ...lead, students: [{ subjects: [lead.students[0].subjects[0]] }] };
      const defaultCollateral = getDefaultCollateral(collateral, quotes, newLead);
      expect(defaultCollateral).toMatchObject({
        cover: {
          url: 'https://llt.imgix.net/v1/1699651596-collateral_fallback.png',
        },
        link: 'https://vt-emails-assets.varsitytutors.com/about/K6/Varsity+Tutors+6-12+Tutoring.pdf',
        subject: 'Explore ACT Tutoring',
      });
    });

    test('Correctly defaults link when no collateralLink is found on quotes', () => {
      const newQuotes = [{ ...quotes[0], collateralUrl: '' }];
      const defaultCollateral = getDefaultCollateral(collateral, newQuotes, lead);
      expect(defaultCollateral).toMatchObject({
        cover: {
          url: 'https://llt.imgix.net/v1/1699651596-collateral_fallback.png',
        },
        link: collateral.link,
        subject: 'Explore Our Tutoring',
      });
    });
  });
});
