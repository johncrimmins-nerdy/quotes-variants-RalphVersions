import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { Meta, StoryObj } from '@storybook/react';
import TwoColumnContainer from './two-column-container';

export default { component: TwoColumnContainer, title: 'Containers/Two Column Container' } as Meta;

const responsiveImage = {
  src: 'https://llt.imgix.net/v1/1655422751-ot_teach-rock_0683.jpg?w=800',
  width: 800,
  height: 533,
  aspectRatio: 1.5,
};

export const Default: StoryObj<typeof TwoColumnContainer> = {
  args: {
    heading: '## This is a heading',
    items: [
      {
        _modelApiKey: 'structured_text_block',
        content: buildSimpleStructuredText('Example content'),
      },
      {
        _modelApiKey: 'media_block',
        media: { responsiveImage },
      },
      {
        _modelApiKey: 'structured_text_block',
        content: buildSimpleStructuredText('Example content'),
      },
      {
        _modelApiKey: 'media_block',
        media: { responsiveImage },
      },
    ],
    footer: 'This is a footer, it can be markdown or a StructuredText blob.',
  },
  argTypes: {
    heading: { type: 'string' },
    footer: { type: 'string' },
  },
};

export const Ordering: StoryObj<typeof TwoColumnContainer> = {
  args: {
    items: [
      <div className="rounded bg-red-400 p-4 text-center text-white">One</div>,
      <div className="rounded bg-blue-400 p-4 text-center text-white">Two</div>,
      <div className="rounded bg-red-400 p-4 text-center text-white">Three</div>,
      <div className="rounded bg-blue-400 p-4 text-center text-white">Four</div>,
      <div className="rounded bg-red-400 p-4 text-center text-white">Five</div>,
      <div className="rounded bg-blue-400 p-4 text-center text-white">Six</div>,
      <div className="rounded bg-red-400 p-4 text-center text-white">Seven</div>,
      <div className="rounded bg-blue-400 p-4 text-center text-white">Eight</div>,
    ],
  },
};
