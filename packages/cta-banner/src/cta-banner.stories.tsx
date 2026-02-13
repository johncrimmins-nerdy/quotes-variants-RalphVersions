import { Meta, StoryObj } from '@storybook/react';
import CTABanner from './cta-banner';

export default {
  argTypes: {
    action: {
      control: {
        type: 'select',
      },
      defaultValue: 'scroll',
      options: ['leadform', 'link', 'scroll'],
    },
  },
  component: CTABanner,
  title: 'CTA Banner',
} as Meta;

export const Default: StoryObj<typeof CTABanner> = {
  args: {
    ctaText: 'Get started',
    href: '',
    phoneNumber: '(800) 803-4058',
    target: '#something',
    text: "We're *open!* **Call now**",
    themeVersion: true,
  },
};

export const PaygoAll: StoryObj<typeof CTABanner> = {
  args: {
    ctaText: 'Get started',
    href: '',
    phoneNumber: '',
    target: '#membership-plans',
    text: 'View *Membership plans*',
    themeVersion: true,
  },
};
