import { Meta, StoryObj } from '@storybook/react';
import Card from './card';

export default { component: Card, title: 'Card/Card' } as Meta;

export const Default: StoryObj<typeof Card> = {
  args: {
    imgSrc:
      'https://llt.imgix.net/v1/1623102986-homepage-yellow-background-illustration.jpg?w=2336',
    linkHref: '/',
    linkText: 'Click me',
  },
};
