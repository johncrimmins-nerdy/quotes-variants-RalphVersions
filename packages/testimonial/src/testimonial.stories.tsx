import { Meta, StoryObj } from '@storybook/react';
import Testimonial from './testimonial';

export default { component: Testimonial, title: 'Testimonial/Testimonial' } as Meta;

export const Default: StoryObj<typeof Testimonial> = {
  args: {
    content:
      'Varsity Tutors has done such a great job of helping my son that I am happy to recommend them over and over again.',
    name: 'A happy customer',
  },
};

export const WithImage: StoryObj<typeof Testimonial> = {
  args: {
    content:
      'Varsity Tutors has done such a great job of helping my son that I am happy to recommend them over and over again.',
    name: 'A happy customer',
    image: {
      aspectRatio: 1,
      width: 320,
      src: 'https://llt.imgix.net/v1/1626269457-avatar-4-4x.png',
    },
  },
};
