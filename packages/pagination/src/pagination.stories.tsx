import { Meta, StoryObj } from '@storybook/react';
import Pagination from './pagination';

export default { component: Pagination, title: 'Pagination' } as Meta;

export const Default: StoryObj<typeof Pagination> = {
  args: {
    totalPages: 10,
    url: '/foo?bar=foobar&foo=foobaring',
  },
};
