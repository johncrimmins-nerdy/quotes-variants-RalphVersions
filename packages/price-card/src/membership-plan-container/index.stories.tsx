import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { StoryObj } from '@storybook/react';
import MembershipPlanContainer from '.';

const story = { component: MembershipPlanContainer, title: 'PriceCard/Membership Plan Container' };
export default story;

export const Default: StoryObj<typeof MembershipPlanContainer> = {
  args: {
    quotes: [],
    footer: buildSimpleStructuredText('Footer'),
    heading: buildSimpleStructuredText('Memberships', 'heading'),
    itemButtonText: 'Select',
    plans: [
      {
        collateralUrl:
          'https://vt-emails-assets.varsitytutors.com/about/K6/Varsity+Tutors+6-12+Tutoring.pdf',
        eyebrow: 'Plans',
        heading: 'Plan One',
        subheading: 'Smallest plan',
        checkmarks: [
          { content: 'Checkmark 1' },
          { content: 'Checkmark 2' },
          { content: 'Checkmark 3' },
          { content: 'Checkmark 4' },
        ],
        currency: 'USD',
        price: '100',
        period: 'month',
        itemCatalogId: '1',
      },
      {
        collateralUrl:
          'https://vt-emails-assets.varsitytutors.com/about/K6/Varsity+Tutors+6-12+Tutoring.pdf',
        eyebrow: 'Plans',
        heading: 'Plan Two',
        subheading: 'Medium plan',
        checkmarks: [
          { content: 'Checkmark 1' },
          { content: 'Checkmark 2' },
          { content: 'Checkmark 3' },
          { content: 'Checkmark 4' },
        ],
        currency: 'USD',
        price: '200',
        period: 'month',
        itemCatalogId: '2',
      },
      {
        collateralUrl:
          'https://vt-emails-assets.varsitytutors.com/about/K6/Varsity+Tutors+6-12+Tutoring.pdf',
        eyebrow: 'Plans',
        heading: 'Plan Three',
        subheading: 'Largest plan',
        checkmarks: [
          { content: 'Checkmark 1' },
          { content: 'Checkmark 2' },
          { content: 'Checkmark 3' },
          { content: 'Checkmark 4' },
        ],
        currency: 'USD',
        price: '300',
        period: 'month',
        itemCatalogId: '3',
      },
    ],
  },
};
