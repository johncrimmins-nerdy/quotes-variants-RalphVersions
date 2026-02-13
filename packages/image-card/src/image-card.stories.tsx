import { GridContainer } from '@nrdy-marketing-engine/grid-container';
import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { Meta, StoryObj } from '@storybook/react';
import { ComponentProps } from 'react';
import ImageCard from './image-card';

export default { component: ImageCard, title: 'Card/Image Card' } as Meta;

const image = {
  responsiveImage: {
    // 3:2 Aspect ratio
    aspectRatio: 1.5,
    src: 'https://llt.imgix.net/v1/1652216801-sketchmasters_ig-square-v02.jpg',
    alt: 'Image card image',
    width: 1000,
  },
};
const content = buildSimpleStructuredText(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit'
);

export const Default: StoryObj<typeof ImageCard> = {
  args: {
    content,
    image,
  },
};

export const ImageCardGrid: StoryObj<typeof GridContainer> = {
  args: {
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3,
    },
    itemLayout: [{ mobile_cols: 1, tablet_cols: 2 }],
    items: [
      // card with long text
      <ImageCard
        {...Default.args}
        content={buildSimpleStructuredText(
          'Lorem ipsum dolor sit amet, consectetur adipiscing elitLorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit'
        )}
        image={image}
      />,
      // clickable card
      <ImageCard {...Default.args} content={content} href={'https://google.com'} image={image} />,
      <ImageCard {...Default.args} content={content} image={image} />,
    ],
  } as Partial<ComponentProps<typeof GridContainer>>,
  render: (args) => <GridContainer {...args} />,
};
