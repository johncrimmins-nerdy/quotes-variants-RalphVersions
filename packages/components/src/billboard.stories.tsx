import { Meta, StoryObj } from '@storybook/react';
import Billboard from './billboard';

export default { component: Billboard, title: 'Hero/Billboard' } as Meta;

export const Default: StoryObj<typeof Billboard> = {
  args: {
    image: {
      alt: 'Background image',
      url: 'https://llt.imgix.net/v1/1654025773-math-hero.png?w=1800',
    },
    heading: 'This is the heading',
    subheading: 'This is some content',
    button: {
      text: 'A button',
    },
  },
};
