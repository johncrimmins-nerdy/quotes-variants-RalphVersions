import { ArgTypes, Meta, StoryObj } from '@storybook/react';
import MediaBlock, { MediaBlockProps } from './media-block';

export default { component: MediaBlock, title: 'Blocks/Media Block' } as Meta;

export const Default: StoryObj<typeof MediaBlock> = {
  argTypes: {
    ['media.responsiveImage.src']: {
      control: { type: 'text' },
    },
    ['media.customData.w']: {
      control: { type: 'number' },
    },
    ['media.customData.h']: {
      control: { type: 'number' },
    },
    ['media.customData.bri']: {
      control: { type: 'range', min: -100, max: 100, step: 1 },
    },
    ['media.customData.sat']: {
      control: { type: 'range', min: -100, max: 100, step: 1 },
    },
    ['media.customData.shape']: {
      control: {
        type: 'select',
        options: ['default', 'circle', 's', 'u', 's-inverse', 'u-inverse'],
      },
    },
    ['media.customData.shadow']: {
      control: {
        type: 'select',
        options: ['default', 'soft', 'hard', 'soft-detached', 'hard-detached'],
      },
    },
    media: {
      table: { disable: true },
    },
    _modelApiKey: {
      table: { disable: true },
    },
  } as Partial<ArgTypes<MediaBlockProps>>,
  args: {
    ['media.responsiveImage.src']:
      'https://llt.imgix.net/v1/1652216801-sketchmasters_ig-square-v02.jpg',
    ['media.customData.w']: 400,
    ['media.customData.h']: 400,
    ['media.customData.bri']: 0,
    ['media.customData.sat']: 0,
    ['media.customData.shape']: 'default',
    ['media.customData.shadow']: 'default',
    media: {
      responsiveImage: {
        width: 400,
        height: 400,
        aspectRatio: 1,
      },
    },
  } as Partial<MediaBlockProps>,
  render: (args) => {
    args = {
      ...args,
      media: {
        customData: {
          w: args['media.customData.w'] || undefined,
          h: args['media.customData.h'] || undefined,
          bri: args['media.customData.bri'] || undefined,
          sat: args['media.customData.sat'] || undefined,
          shape: args['media.customData.shape'] || undefined,
          shadow: args['media.customData.shadow'] || undefined,
        },
        responsiveImage: {
          ...args.media.responsiveImage,
          src: args['media.responsiveImage.src'],
        },
      },
    };

    return <MediaBlock {...args} />;
  },
};
