import { Meta, StoryObj } from '@storybook/react';
import AppsBar from './apps-bar';

export default { component: AppsBar, title: 'Bar/AppsBar' } as Meta;

export const Default: StoryObj<typeof AppsBar> = {
  args: {},
};
