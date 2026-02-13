import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { ArgTypes, Meta, StoryObj } from '@storybook/react';
import { ComponentProps } from 'react';
import GridContainer from './grid-container';

export default { component: GridContainer, title: 'Containers/Grid Container' } as Meta;

export const Default: StoryObj<typeof GridContainer> = {
  argTypes: {
    ['columns.mobile']: { control: { type: 'number', min: 1, max: 5, step: 1 } },
    ['columns.tablet']: { control: { type: 'number', min: 1, max: 5, step: 1 } },
    ['columns.desktop']: { control: { type: 'number', min: 1, max: 5, step: 1 } },
    _modelApiKey: { table: { disable: true } },
    itemLayout: { table: { disable: true } },
    columns: { table: { disable: true } },
    heading: { control: { type: 'text' } },
    footer: { control: { type: 'text' } },
  } as Partial<ArgTypes<ComponentProps<typeof GridContainer>>>,

  args: {
    ['columns.mobile']: 2,
    ['columns.tablet']: 3,
    ['columns.desktop']: 4,
    items: ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'],
  } as Partial<ComponentProps<typeof GridContainer>>,

  render: (args) => {
    const customArgs = {
      columns: {
        mobile: args['columns.mobile'],
        tablet: args['columns.tablet'],
        desktop: args['columns.desktop'],
      },
      heading:
        typeof args.heading === 'string'
          ? buildSimpleStructuredText(args.heading, 'heading')
          : args.heading,
    };

    return <GridContainer {...args} {...customArgs} />;
  },
};

export const Cards: StoryObj<typeof GridContainer> = {
  ...Default,
  args: {
    ...Default.args,
    ['columns.mobile']: 2,
    ['columns.tablet']: 2,
    ['columns.desktop']: 3,
    itemLayout: [{ mobile_cols: 2, tablet_cols: 2 }],
    items: [
      {
        _modelApiKey: 'price_card',
        content: buildSimpleStructuredText(
          'This is a card with some content inside, it spans 2 columns on tablet and mobile.'
        ),
        heading: buildSimpleStructuredText('A heading', 'heading'),
        price: '$50',
      },
      {
        _modelApiKey: 'price_card',
        content: buildSimpleStructuredText('This is a card with some content inside.'),
        heading: buildSimpleStructuredText('A heading', 'heading'),
        price: '$100',
      },
      {
        _modelApiKey: 'price_card',
        content: buildSimpleStructuredText('This is a card with some content inside.'),
        heading: buildSimpleStructuredText('A heading', 'heading'),
        price: '$300',
      },
    ],
  } as Partial<ComponentProps<typeof GridContainer>>,
};
