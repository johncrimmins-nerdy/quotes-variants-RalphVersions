import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { Theme, ThemeProps } from '@nrdy-marketing-engine/theming';
import { Meta, StoryObj } from '@storybook/react';
import CardViewContainer from './card-view-container';

export default { component: CardViewContainer, title: 'Card View/Card View Container' } as Meta;

export const Default: StoryObj<typeof CardViewContainer> = {
  args: {
    mobileView: 'grid',
    tabletView: 'grid',
    desktopView: 'grid',
    desktopColumns: 3,
    mobileColumns: 1,
    tabletColumns: 2,
    items: [
      {
        _modelApiKey: 'button_card',
        content: buildSimpleStructuredText('Here is card one.'),
      },
      {
        _modelApiKey: 'button_card',
        content: buildSimpleStructuredText('Here is card two.'),
      },
      {
        _modelApiKey: 'button_card',
        content: buildSimpleStructuredText('Here is card three.'),
      },
      {
        _modelApiKey: 'button_card',
        content: buildSimpleStructuredText(
          'Here is card four. It has longer text so that we can test what happens to other grid items.'
        ),
      },
      {
        _modelApiKey: 'button_card',
        content: buildSimpleStructuredText('Here is card five.'),
      },
      {
        _modelApiKey: 'button_card',
        content: buildSimpleStructuredText('Here is card six.'),
      },
    ],
    heading: buildSimpleStructuredText('This is a heading', 'heading'),
    footer: buildSimpleStructuredText('Whatever you need it can go here in the footer.'),
  },
};

// Helper function to build the examples below
const themedExample = ({
  theme = {},
  itemTemplate,
}: {
  itemTemplate: (content: string) => {};
  theme?: ThemeProps;
}): StoryObj<typeof CardViewContainer> => ({
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    mobileView: 'carousel',
    tabletView: 'carousel',
    desktopView: 'carousel',
    desktopColumns: 3,
    mobileColumns: 1,
    tabletColumns: 2,
    items: ['one', 'two', 'three', 'four', 'five', 'six']
      .map((word) => `Here is card ${word}.`)
      .map(itemTemplate),
  },
  render: (args) => (
    <Theme theme={theme}>
      <div className="py-8 container-xl">
        This demo is best viewed in Canvas and using the viewport picker in the toolbar.
      </div>
      <CardViewContainer {...args} />
      <div className="py-8 container-xl">
        Here is some text, so that you can see how it lines up with the cards above. Lorem ipsum
        dolor sit amet, consectetur adipiscing elit. Vivamus et commodo ipsum. Cras a quam dictum,
        ultricies libero sit amet, porta sem. Nunc vitae purus scelerisque, mollis massa vitae,
        egestas augue. Sed efficitur neque odio, nec tempor felis ullamcorper at. Praesent tincidunt
        bibendum nisl ac posuere. Quisque pulvinar feugiat arcu, feugiat convallis arcu pulvinar ac.
        Quisque pulvinar nunc a nisl sagittis, sed consectetur nulla cursus.
      </div>
    </Theme>
  ),
});

export const Themed = themedExample({
  theme: {
    backgroundColor: '#94464c',
    textColor: '#fff',
    primaryColor: '#fff',
  },
  itemTemplate: (content) => ({
    _modelApiKey: 'button_card',
    content: buildSimpleStructuredText(content),
  }),
});

export const PriceCards = themedExample({
  theme: {
    backgroundColor: '#4287f5',
    textColor: '#fff',
    primaryColor: '#fff',
  },
  itemTemplate: (content) => ({
    _modelApiKey: 'price_card',
    heading: buildSimpleStructuredText('Heading', 'heading'),
    content: buildSimpleStructuredText(content),
    price: '$299',
  }),
});
