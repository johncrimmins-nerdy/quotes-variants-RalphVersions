import { Meta, StoryObj } from '@storybook/react';
import Feedback from './alert';

export default { component: Feedback, title: 'Feedback/Alert' } as Meta;

export const Default: StoryObj<typeof Feedback> = {
  args: {
    severity: 'success',
    children: 'Thank you for your purchase',
  },
};
