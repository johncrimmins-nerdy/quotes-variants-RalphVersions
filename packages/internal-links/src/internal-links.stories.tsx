import { GridContainer } from '@nrdy-marketing-engine/grid-container';
import { Meta, StoryObj } from '@storybook/react';
import InternalLinks from './internal-links';

const dummyTitle = 'Dummy Title Near Me';

const dummyData = [
  { link: '/halo_5_guardians-tutors', label: 'Halo 5 Guardians Tutors' },
  {
    link: '/plants_vs_zombies_garden_warfare_2-tutors',
    label: 'Plants Vs Zombies Garden Warfare 2 Tutors',
  },
  { link: '/minecraft-tutors', label: 'Minecraft Tutors' },
  { link: '/unity-tutors', label: 'Unity Tutors' },
  { link: '/rocket_league-tutors', label: 'Rocket League Tutors' },
  { link: '/halo_reach-tutors', label: 'Halo Reach Tutors' },
  { link: '/fifa_18-tutors', label: 'Fifa 18 Tutors' },
  { link: '/call_of_duty_wwii-tutors', label: 'Call Of Duty Wwii Tutors' },
  { link: '/maple-tutors', label: 'Maple Tutors' },
  {
    link: '/lego_star_wars_the_complete_saga-tutors',
    label: 'Lego Star Wars Tutors',
  },
  {
    link: '/the_legend_of_zelda_breath_of_the_wild-tutors',
    label: 'The Legend Of Zelda Tutors',
  },
  { link: '/grand_theft_auto_v-tutors', label: 'Grand Theft Auto V Tutors' },
];

export default {
  component: InternalLinks,
  title: 'Internal Links/Internal Links',
  decorators: [(Story) => <Story internalLinks={dummyData} subject={dummyTitle} />],
} as Meta;

export const Default: StoryObj<typeof InternalLinks> = {
  args: {
    internalLinks: dummyData,
    title: dummyTitle,
  },
};

export const Mobile: StoryObj<typeof InternalLinks> = {
  args: {
    internalLinks: dummyData,
    title: dummyTitle,
  },
};

Mobile.parameters = {
  viewport: {
    defaultViewport: 'mobileView',
  },
  design: [
    {
      name: 'Mobile - Internal Links',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=3223%3A3755&t=yNVCTXLlELNOHGTV-0',
    },
  ],
};

export const Desktop: StoryObj<typeof InternalLinks> = {
  args: {
    internalLinks: dummyData,
    title: dummyTitle,
  },
};

Desktop.parameters = {
  viewport: {
    defaultViewport: 'desktopView',
  },
  design: [
    {
      name: 'Desktop - Internal Links',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=3223%3A3754&t=yNVCTXLlELNOHGTV-0',
    },
  ],
};

export const InAGridContainer: StoryObj<typeof GridContainer> = {
  args: {
    columns: {
      mobile: 1,
      tablet: 1,
      desktop: 1,
    },
    itemLayout: [{ mobile_cols: 1, tablet_cols: 1 }],
    items: [<InternalLinks internalLinks={dummyData} title={dummyTitle} />],
  },
  render: (args) => <GridContainer {...args} />,
};
