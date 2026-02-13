import { Meta, StoryObj } from '@storybook/react';
import WelcomeFirstLearnerForm from './welcome-first-learner-form';

export default {
  component: WelcomeFirstLearnerForm,
  title: 'Form/Welcome First Learner Form',
} as Meta;

export const Default: StoryObj<typeof WelcomeFirstLearnerForm> = {
  args: {},
};
