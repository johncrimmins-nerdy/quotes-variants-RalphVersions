import { Meta, StoryObj } from '@storybook/react';
import ButtonBlock from './button-block';

export default { component: ButtonBlock, title: 'Button Block' } as Meta;

export const Default: StoryObj<typeof ButtonBlock> = {
  args: {
    buttons: [{ text: 'Button One' }, { text: 'Button Two' }],
  },
};
