import { Meta, StoryObj } from '@storybook/react';
import InputStoryContainer from './input-story-container';
import ZipCodeInput from './zip-code-input';

export default { component: ZipCodeInput, title: 'FOrm/Inputs/Zip Code Input' } as Meta;

export const Default: StoryObj<typeof ZipCodeInput> = {
  argTypes: {
    type: { control: false },
  },
  args: {
    autoFocus: false,
    type: 'zip_code',
  },
  render: (args) => <InputStoryContainer {...args} Component={ZipCodeInput} />,
};
