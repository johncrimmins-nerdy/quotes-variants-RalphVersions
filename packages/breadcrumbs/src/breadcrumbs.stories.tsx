import { Meta, StoryObj } from '@storybook/react';
import Breadcrumbs from './breadcrumbs';

export default { component: Breadcrumbs, title: 'Breadcrumbs/Breadcrumbs' } as Meta;

export const Default: StoryObj<typeof Breadcrumbs> = {
  args: {
    breadCrumbItems: [
      { label: 'Home', url: '/' },
      { label: 'Ohio', url: '/ohio-tutors' },
      { label: 'Cincinatti Tutors', url: '/cincinatti-tutors' },
    ],
  },
};
