import { Meta, StoryObj } from '@storybook/react';
import { buildStructuredText, content } from '../fixtures/structured-text';
import StructuredText from './structured-text';

export default { component: StructuredText, title: 'Structured Text/Structured Text' } as Meta;

export const Default: StoryObj<typeof StructuredText> = {
  args: {
    content,
  },
  argTypes: {
    _modelApiKey: {
      table: { disable: true },
    },
  },
};

export const BlockQuote: StoryObj<typeof StructuredText> = {
  args: {
    content: buildStructuredText({
      children: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'span',
              value:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent tellus arcu, viverra nec finibus eget, volutpat a neque. Phasellus id dolor aliquet, varius eros a, ullamcorper ipsum. Donec ut pellentesque magna, at dapibus nunc. Vivamus lobortis, sem sit amet lobortis hendrerit, magna leo pulvinar ligula, sit amet auctor orci nunc rutrum orci.',
            },
          ],
        },
        {
          type: 'blockquote',
          attribution: 'A person',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'span',
                  value: 'Wow I love that lorem ipsum text!',
                },
              ],
            },
          ],
        },
        {
          type: 'paragraph',
          children: [
            {
              type: 'span',
              value:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent tellus arcu, viverra nec finibus eget, volutpat a neque. Phasellus id dolor aliquet, varius eros a, ullamcorper ipsum. Donec ut pellentesque magna, at dapibus nunc. Vivamus lobortis, sem sit amet lobortis hendrerit, magna leo pulvinar ligula, sit amet auctor orci nunc rutrum orci.',
            },
          ],
        },
      ],
    }),
  },
  render: (args) => (
    <div className="container-lg">
      <StructuredText {...args} />
    </div>
  ),
};
