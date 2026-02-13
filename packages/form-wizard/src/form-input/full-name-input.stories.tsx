import { Meta, StoryObj } from '@storybook/react';
import FullNameInput from './full-name-input';
import InputStoryContainer from './input-story-container';

export default { component: FullNameInput, title: 'Form/Inputs/Full Name Input' } as Meta;

export const Default: StoryObj<typeof FullNameInput> = {
  argTypes: {
    type: { control: false },
  },
  args: {
    autoFocus: false,
    type: 'full_name',
  },
  render: (args) => <InputStoryContainer {...args} Component={FullNameInput} />,
};
