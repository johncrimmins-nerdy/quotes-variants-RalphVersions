import { Meta, StoryObj } from '@storybook/react';
import Carousel from '.';
import CarouselCard from '../carousel-card';

export default { component: Carousel, title: 'Card View/Carousel' } as Meta;

export const Default: StoryObj<typeof Carousel> = {
  args: {
    arrows: true,
    children: [
      <CarouselCard body="Here is card one." key="1" />,
      <CarouselCard body="Here is card two." key="2" />,
      <CarouselCard body="Here is card three." footer="This card has a footer." key="3" />,
      <CarouselCard body="Here is card four." key="4" />,
      <CarouselCard body="Here is card five." key="5" />,
      <CarouselCard body="Here is card six." key="6" />,
    ],
    equalHeights: true,
    pagination: true,
    spaceBetween: 12,
  },
  render: (props) => (
    <div style={{ background: '#eee', padding: '1rem 0' }}>
      <Carousel {...props} />
    </div>
  ),
};
