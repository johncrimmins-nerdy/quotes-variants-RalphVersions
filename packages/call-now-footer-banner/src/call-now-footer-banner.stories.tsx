import { Meta, StoryObj } from '@storybook/react';
import CallNowFooterBanner from './call-now-footer-banner';

export default { component: CallNowFooterBanner, title: 'Banners/CallNowFooterBanner' } as Meta;

export const Default: StoryObj<typeof CallNowFooterBanner> = {
  args: {},
};

export const Mobile: StoryObj<typeof CallNowFooterBanner> = {
  args: {},
};

Mobile.parameters = {
  viewport: {
    defaultViewport: 'mobileView',
  },
  design: [
    {
      name: 'Mobile - phone banner (banner only)',
      type: 'figma',
      url: 'https://www.figma.com/file/5wli3CTeiJn3trPiVprqmJ/QuoteCX?type=design&node-id=841-1131&mode=design&t=1IytZiS50m2MW3Vj-4',
    },
  ],
};

export const Desktop: StoryObj<typeof CallNowFooterBanner> = {
  args: {},
};

Desktop.parameters = {
  viewport: {
    defaultViewport: 'desktopView',
  },
  design: [
    {
      name: 'Desktop - phone banner (banner only)',
      type: 'figma',
      url: 'https://www.figma.com/file/5wli3CTeiJn3trPiVprqmJ/QuoteCX?type=design&node-id=841-355&mode=design&t=1IytZiS50m2MW3Vj-4',
    },
  ],
};
