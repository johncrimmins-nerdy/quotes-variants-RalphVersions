import { Meta, StoryObj } from '@storybook/react';
import GridBlock from './grid-block';

export default { component: GridBlock, title: 'Blocks/Grid Block' } as Meta;

export const Default: StoryObj<typeof GridBlock> = {
  args: {
    variant: 'plain',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 4,
    },
    items: [
      {
        heading: 'Heading One',
        content: 'Content',
      },
      {
        heading: 'Heading Two',
        content: 'Content',
      },
      {
        heading: 'Heading Three',
        content: 'Content',
      },
      {
        heading: 'Heading Four',
        content: 'Content',
      },
    ],
  },
};
