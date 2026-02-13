import { Meta, StoryObj } from '@storybook/react';
import EmailInput from './email-input';
import InputStoryContainer from './input-story-container';

export default { component: EmailInput, title: 'Form/Inputs/Email Input' } as Meta;

export const Default: StoryObj<typeof EmailInput> = {
  argTypes: {
    type: { control: false },
  },
  args: {
    autoFocus: false,
    type: 'email',
  },
  render: (args) => <InputStoryContainer {...args} Component={EmailInput} />,
};
