import { Meta, StoryObj } from '@storybook/react';
import InputStoryContainer from './input-story-container';
import PhoneNumberInput from './phone-number-input';

export default { component: PhoneNumberInput, title: 'Form/Inputs/Phone Number Input' } as Meta;

export const Default: StoryObj<typeof PhoneNumberInput> = {
  argTypes: {
    type: { control: false },
  },
  args: {
    autoFocus: false,
    type: 'phone_number',
  },
  render: (args) => <InputStoryContainer {...args} Component={PhoneNumberInput} />,
};
