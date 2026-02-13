import { Meta, StoryObj } from '@storybook/react';
import { buildLinkList } from '../fixtures/link-list';
import ColumnsMobileAccordion from './columns-mobile-accordion';

export default {
  component: ColumnsMobileAccordion,
  title: 'Navigation/Columns Mobile Accordion',
} as Meta;

export const Default: StoryObj<typeof ColumnsMobileAccordion> = {
  args: {
    columns: [
      {
        heading: 'Quick Links',
        content: buildLinkList(
          [
            'GRE Blog',
            'Admissions calculator',
            'Exam Guide',
            'State Guidelines',
            'Studying Pointers',
          ].map((text) => ({ text, href: `/gre/resources#${text}` }))
        ),
      },
      {
        heading: 'Free Resources',
        content: buildLinkList(
          [
            'Downloadable study plans',
            'Free Trial Sessions',
            'Test Practice Questions',
            'StateFree Admission Course',
            'Live Webinars',
          ].map((text) => ({ text, href: `/gre/free-resources#${text}` }))
        ),
      },
      {
        heading: 'Popular GRE Classes',
        content: buildLinkList(
          [
            'Exam Bootcamp',
            'On-Demand Learning Course',
            '10-Week Prep Class',
            '5-Week Prep Class',
            'Live Webinars',
          ].map((text) => ({ text, href: `/gre/resources/classes#${text}` }))
        ),
      },
      {
        heading: 'View Our Prep Sites',
        content: buildLinkList(
          ['GRE', 'GMAT', 'SIE', 'NCLEX'].map((text) => ({
            text,
            href: `/gre/resources/prep-sites#${text}`,
          }))
        ),
      },
    ],
  },
};
