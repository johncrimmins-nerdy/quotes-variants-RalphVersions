import { Meta, StoryObj } from '@storybook/react';
import AgreeToTermsInput from './agree-to-terms-input';
import InputStoryContainer from './input-story-container';

export default {
  component: AgreeToTermsInput,
  title: 'Form/Inputs/Agree To Terms Input',
} as Meta;

export const Default: StoryObj<typeof AgreeToTermsInput> = {
  argTypes: {
    type: { control: false },
  },
  args: {
    autoFocus: false,
    type: 'agree_to_terms',
  },
  render: (args) => <InputStoryContainer {...args} Component={AgreeToTermsInput} />,
};
