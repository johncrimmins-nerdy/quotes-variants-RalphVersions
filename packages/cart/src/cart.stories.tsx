import { Meta, StoryObj } from '@storybook/react';
import Cart from './cart';

export default { component: Cart, title: 'Cart/Cart' } as Meta;

export const Default: StoryObj<typeof Cart> = {
  args: {},
};
