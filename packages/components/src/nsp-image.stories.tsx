import { ArgTypes, Meta, StoryObj } from '@storybook/react';
import NspImage, { DatoImageProps } from './nsp-image';

export default { component: NspImage, title: 'NSP Image' } as Meta;

export const Default: StoryObj<typeof NspImage> = {
  argTypes: {
    ['customData.bri']: {
      control: { type: 'range', min: -100, max: 100, step: 1 },
    },
    ['customData.sat']: {
      control: { type: 'range', min: -100, max: 100, step: 1 },
    },
    ['customData.shape']: {
      control: {
        type: 'select',
        options: ['default', 'circle', 's', 'u', 's-inverse', 'u-inverse'],
      },
    },
    ['customData.shadow']: {
      control: {
        type: 'select',
        options: ['default', 'soft', 'hard', 'soft-detached', 'hard-detached'],
      },
    },
  } as Partial<ArgTypes<DatoImageProps>>,
  args: {
    url: 'https://llt.imgix.net/v1/1652216801-sketchmasters_ig-square-v02.jpg',
    width: 400,
    height: 400,
  },
  render: (args) => {
    const customData = {
      bri: args['customData.bri'],
      sat: args['customData.sat'],
      shape: args['customData.shape'],
      shadow: args['customData.shadow'],
      ...args.customData,
    };

    return (
      <div className="p-6">
        <NspImage {...args} customData={customData} />
      </div>
    );
  },
};
