import { Meta, StoryObj } from '@storybook/react';
import DynamicCarouselContainer from '.';

export default {
  component: DynamicCarouselContainer,
  title: 'Containers/Dynamic Carousel Container',
} as Meta;

export const ItemSearch: StoryObj<typeof DynamicCarouselContainer> = {
  args: {
    search: {
      __typename: 'ItemSearchRecord',
      atoms: ['title', 'description'],
      businessUnits: [],
      filters: {},
      grades: [],
      parentTags: [],
      productType: '',
      query: 'Math',
      size: 8,
      subjects: [],
    },
  },
};

export const SubjectSearch: StoryObj<typeof DynamicCarouselContainer> = {
  args: {
    search: {
      __typename: 'SubjectSearchRecord',
      atoms: ['title'],
      subject: 'ACT English',
    },
  },
};
