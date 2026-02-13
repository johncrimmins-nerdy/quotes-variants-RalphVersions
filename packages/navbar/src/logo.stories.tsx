import { Meta, StoryObj } from '@storybook/react';
import Logo from './logo';

export default { component: Logo, title: 'Logo' } as Meta;

export const Default: StoryObj<typeof Logo> = {
  args: {},
};
