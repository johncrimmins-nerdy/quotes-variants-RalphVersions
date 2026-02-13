import { StoryObj } from '@storybook/react';
import PriceCardCarouselItem from './price-card-carousel-item';
import PriceCardDrawer from './price-card-drawer';

const story = { component: PriceCardDrawer, title: 'PriceCard/Price Card Drawer' };
export default story;

export const Default: StoryObj<typeof PriceCardDrawer> = {
  args: {
    children: [
      <PriceCardCarouselItem
        buttonText="Select"
        checkmarks={[]}
        collateralUrl=""
        currency="USD"
        heading="One"
        itemCatalogId="1"
        key="1"
        period="month"
        price="100"
      />,
      <PriceCardCarouselItem
        buttonText="Select"
        checkmarks={[]}
        collateralUrl=""
        currency="USD"
        heading="Two"
        itemCatalogId="2"
        key="2"
        period="month"
        price="200"
      />,
      <PriceCardCarouselItem
        buttonText="Select"
        checkmarks={[]}
        collateralUrl=""
        currency="USD"
        heading="Three"
        itemCatalogId="3"
        key="3"
        period="month"
        price="300"
      />,
    ],
  },
};
