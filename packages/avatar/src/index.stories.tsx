import { Meta, StoryObj } from '@storybook/react';
import Avatar from '.';

export default { title: 'Avatar', component: Avatar } as Meta;

export const Default: StoryObj<typeof Avatar> = {
  args: {
    checkmark: true,
    src: 'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
    alt: 'John Doe',
  },
};

export const Named: StoryObj<typeof Avatar> = {
  args: {
    username: 'John Doe',
    style: { backgroundColor: 'orange' },
  },
};

export const Errored: StoryObj<typeof Avatar> = {
  args: {
    src: 'https://assets2.varsitytutors.com/not-found.jpg',
    alt: 'John Doe',
  },
};
