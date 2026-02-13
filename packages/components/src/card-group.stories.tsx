import { Meta, StoryObj } from '@storybook/react';
import CardGroup from './card-group';

export default { component: CardGroup, title: 'Card/Card Group' } as Meta;

export const Default: StoryObj<typeof CardGroup> = {
  args: {
    cardItems: [
      {
        imgSrc:
          'https://llt.imgix.net/v1/1623102986-homepage-yellow-background-illustration.jpg?w=2336',
        linkHref: '/',
        linkText: 'Click me',
        headline: 'Card One',
        eyebrow: 'Eyebrow',
        details: 'Details',
      },
      {
        imgSrc:
          'https://llt.imgix.net/v1/1623102986-homepage-yellow-background-illustration.jpg?w=2336',
        linkHref: '/',
        linkText: 'Click me',
        headline: 'Card Two',
        eyebrow: 'Eyebrow',
        details: 'Details',
      },
    ],
  },
};
