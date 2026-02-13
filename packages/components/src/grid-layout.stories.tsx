import { Meta, StoryObj } from '@storybook/react';
import GridLayout from './grid-layout';

export default { component: GridLayout, title: 'Grid Layout' } as Meta;

export const Default: StoryObj<typeof GridLayout> = {
  args: {
    children:
      'Any child components or text can go here. The content will be constrained to the width of the grid layout.',
  },
};
