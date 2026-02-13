import { Meta, StoryObj } from '@storybook/react';
import NspComponent from './nsp-component';

export default { component: NspComponent, title: 'NSP Block' } as Meta;

export const Default: StoryObj<typeof NspComponent> = {
  args: {},
};
