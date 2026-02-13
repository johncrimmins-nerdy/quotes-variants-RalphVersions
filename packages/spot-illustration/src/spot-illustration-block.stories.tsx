import { Meta, StoryObj } from '@storybook/react';
import { SpotIllustrationBlockVariant } from '../@types/schema';
import SpotIllustrationBlock from './spot-illustration-block';

export default {
  component: SpotIllustrationBlock,
  title: 'Blocks/Spot Illustration Content Block',
  argTypes: {
    variant: {
      control: 'select',
      description: 'variant',
      options: SpotIllustrationBlockVariant,
    },
  },
} as Meta;

export const Default: StoryObj<typeof SpotIllustrationBlock> = {
  args: {
    variant: SpotIllustrationBlockVariant.ImageTop,
    heading: 'Heading Text',
    subtext: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    image: {
      responsiveImage: {
        // 3:2 Aspect ratio
        aspectRatio: 1.5,
        src: 'https://llt.imgix.net/v1/1652216801-sketchmasters_ig-square-v02.jpg',
        width: 100,
        height: 100,
        alt: 'Spot illustration image',
      },
    },
  },
};
