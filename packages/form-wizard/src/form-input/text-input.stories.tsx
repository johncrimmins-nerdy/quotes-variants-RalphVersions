import { Meta, StoryObj } from '@storybook/react';
import InputStoryContainer from './input-story-container';
import TextInput from './text-input';

export default { component: TextInput, title: 'Form/Inputs/Text Input' } as Meta;

export const Default: StoryObj<typeof TextInput> = {
  args: {
    autoFocus: false,
    type: 'text',
  },
  render: (args) => <InputStoryContainer {...args} Component={TextInput} />,
};
