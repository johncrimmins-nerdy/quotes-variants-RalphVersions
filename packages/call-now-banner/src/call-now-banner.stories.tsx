import { Meta, StoryObj } from '@storybook/react';
import CallNowBanner from './call-now-banner';

export default { component: CallNowBanner, title: 'Banners/CallNowBanner' } as Meta;

export const Default: StoryObj<typeof CallNowBanner> = {
  args: {},
};

export const Mobile: StoryObj<typeof CallNowBanner> = {
  args: {},
};

Mobile.parameters = {
  viewport: {
    defaultViewport: 'mobileView',
  },
  design: [
    {
      name: 'Mobile - sticky phone banner (banner only)',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=501%3A22&t=FHYfdRDqNGmgcpXY-0',
    },
    {
      name: 'Mobile - sticky phone banner (underneath nav)',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=1843%3A3345&t=FHYfdRDqNGmgcpXY-0',
    },
  ],
};

export const Desktop: StoryObj<typeof CallNowBanner> = {
  args: {},
};

Desktop.parameters = {
  viewport: {
    defaultViewport: 'desktopView',
  },
  design: [
    {
      name: 'Desktop - sticky phone banner (banner only)',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=3124%3A3447&t=FHYfdRDqNGmgcpXY-0',
    },
    {
      name: 'Desktop - sticky phone banner (underneath nav)',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=1843%3A3316&t=FHYfdRDqNGmgcpXY-0',
    },
  ],
};
