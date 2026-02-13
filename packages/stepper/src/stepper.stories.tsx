import { Meta, StoryObj } from '@storybook/react';
import Stepper from './stepper';

export default { component: Stepper, title: 'Navigation/Stepper' } as Meta;

export const Default: StoryObj<typeof Stepper> = {
  args: {
    initialStep: 1,
    initialTotalSteps: 3,
  },
};
