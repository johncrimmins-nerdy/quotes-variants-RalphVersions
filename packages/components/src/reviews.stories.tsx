import { Meta, StoryObj } from '@storybook/react';
import Reviews from './reviews';

export default { component: Reviews, title: 'Reviews' } as Meta;

export const Default: StoryObj<typeof Reviews> = {
  args: {
    reviewItems: [
      {
        starRating: 4,
        reviewerLocation: 'Austin, TX',
        content: 'Varsity Tutors is great!',
        reviewName: 'Mary',
      },
      {
        starRating: 5,
        reviewerLocation: 'New York City, NY',
        content: 'My kid loves it!',
        reviewName: 'John',
      },
    ],
  },
};
