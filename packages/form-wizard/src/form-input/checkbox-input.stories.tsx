import { Meta, StoryObj } from '@storybook/react';
import CheckboxInput from './checkbox-input';
import InputStoryContainer from './input-story-container';

export default {
  component: CheckboxInput,
  title: 'Form/Inputs/Checkbox Input',
} as Meta;

export const Default: StoryObj<typeof CheckboxInput> = {
  args: {
    autoFocus: false,
    type: 'checkbox',
  },
  render: (args) => <InputStoryContainer {...args} Component={CheckboxInput} />,
};
