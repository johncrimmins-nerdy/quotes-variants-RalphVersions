import { GridContainer } from '@nrdy-marketing-engine/grid-container';
import { Meta, StoryObj } from '@storybook/react';
import { ComponentProps } from 'react';
import BigDataBlock from './big-data-block';

export default { component: BigDataBlock, title: 'Blocks/Big Data Block' } as Meta;

export const Default: StoryObj<typeof BigDataBlock> = {
  args: {
    value: '200,000+',
    content: 'hours of certs + license tutoring',
  },
};

export const BigDataGrid: StoryObj<typeof GridContainer> = {
  args: {
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3,
    },
    itemLayout: [{ mobile_cols: 1, tablet_cols: 2 }],
    items: [
      <BigDataBlock content="customer satisfaction rating" value="97%" />,
      <BigDataBlock content="years of tutoring experience" value="15" />,
      <BigDataBlock content="hours of certs + license tutoring" value="200,000+" />,
    ],
  } as Partial<ComponentProps<typeof GridContainer>>,
  render: (args) => <GridContainer {...args} />,
};
