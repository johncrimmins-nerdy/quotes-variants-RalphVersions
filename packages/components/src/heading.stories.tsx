import { Meta, StoryObj } from '@storybook/react';
import Heading from './heading';

export default { component: Heading, title: 'Heading' } as Meta;

export const Default: StoryObj<typeof Heading> = {
  args: {
    children: 'This is the heading',
    level: 2,
  },
};
