import { buildStructuredText } from '@nrdy-marketing-engine/structured-text';
import { ArgTypes, Meta, StoryObj } from '@storybook/react';
import PriceCard, { PriceCardProps } from './price-card';

export default { component: PriceCard, title: 'Cards/Price Card' } as Meta;

interface StoryPriceCardProps extends PriceCardProps {
  'buttons.0.text': string;
  'buttons.0.variant': string;
}

export const Default: StoryObj<typeof PriceCard> = {
  argTypes: {
    buttons: { table: { disable: true } },
    ['buttons.0.text']: {
      control: { type: 'text' },
      defaultValue: 'Get Started',
    },
    ['buttons.0.variant']: {
      control: { type: 'select' },
      options: ['primary', 'secondary'],
      defaultValue: 'primary',
    },
  } as Partial<ArgTypes<StoryPriceCardProps>>,
  args: {
    price: '$599',
    content: buildStructuredText({
      children: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'span',
              value: 'All kinds of classes available at Varsity Tutors at great prices.',
            },
          ],
        },
        {
          type: 'list',
          style: 'bulleted',
          children: [
            {
              type: 'listItem',
              children: [
                {
                  type: 'paragraph',
                  children: [{ type: 'span', value: 'First item' }],
                },
              ],
            },
            {
              type: 'listItem',
              children: [
                {
                  type: 'paragraph',
                  children: [{ type: 'span', value: 'Second item' }],
                },
              ],
            },
            {
              type: 'listItem',
              children: [
                {
                  type: 'paragraph',
                  children: [{ type: 'span', value: 'Third item' }],
                },
              ],
            },
          ],
        },
      ],
    }),
    heading: buildStructuredText({
      children: [
        {
          type: 'heading',
          level: 3,
          children: [
            {
              type: 'span',
              value: 'Small classes available',
            },
          ],
        },
        {
          type: 'paragraph',
          children: [
            {
              type: 'span',
              value: '(Intensive pace)',
            },
          ],
        },
      ],
    }),
  },
  render: (args) => {
    const {
      ['buttons.0.text']: text,
      ['buttons.0.variant']: variant,
      ...rest
    } = args as StoryPriceCardProps;

    return (
      <div className="grid lg:grid-cols-3 gap-6">
        <PriceCard buttons={[{ text, variant }]} {...rest} />
        <PriceCard buttons={[{ text, variant }]} {...rest} />
        <PriceCard buttons={[{ text, variant }]} {...rest} />
      </div>
    );
  },
};
