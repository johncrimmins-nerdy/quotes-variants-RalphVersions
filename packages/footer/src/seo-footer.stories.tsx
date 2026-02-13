import {
  DarkMicrositeFooter,
  LightMicrositeFooter,
} from '@nrdy-marketing-engine/components/src/microsite-footer';
import { Meta, StoryObj } from '@storybook/react';
import SeoFooter from './seo-footer';
import SimpleFooter from './simple-footer';

const columns = [
  {
    heading: 'Quick Links',
    content: [
      'GRE Blog',
      'Admissions calculator',
      'Exam Guide',
      'State Guidelines',
      'Studying Pointers',
    ].map((text) => ({ text, href: `/gre/resources#${text}` })),
  },
  {
    heading: 'Free Resources',
    content: [
      'Downloadable study plans',
      'Free Trial Sessions',
      'Test Practice Questions',
      'StateFree Admission Course',
      'Live Webinars',
    ].map((text) => ({ text, href: `/gre/free-resources#${text}` })),
  },
  {
    heading: 'Popular GRE Classes',
    content: [
      'Exam Bootcamp',
      'On-Demand Learning Course',
      '10-Week Prep Class',
      '5-Week Prep Class',
      'Live Webinars',
    ].map((text) => ({ text, href: `/gre/resources/classes#${text}` })),
  },
  {
    heading: 'View Our Prep Sites',
    content: ['GRE', 'GMAT', 'SIE', 'NCLEX'].map((text) => ({
      text,
      href: `/gre/resources/prep-sites#${text}`,
    })),
  },
];

export default {
  component: SeoFooter,
  title: 'Navigation/Footer',
} as Meta;

export const Default: StoryObj<typeof SeoFooter> = {
  parameters: {
    design: [
      {
        name: 'Desktop - SEO Footer',
        type: 'figma',
        url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=3271%3A3762&t=8Ir2Eb7Msjtcwx82-0',
      },
      {
        name: 'Mobile - Seo Footer',
        type: 'figma',
        url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=3271%3A3835&t=8Ir2Eb7Msjtcwx82-0',
      },
    ],
  },
};

export const Simple = { render: () => <SimpleFooter /> };
export const MicrositeLight = {
  render: () => <LightMicrositeFooter columns={columns} />,
};
export const MicrositeDark = {
  render: () => <DarkMicrositeFooter columns={columns} />,
};
