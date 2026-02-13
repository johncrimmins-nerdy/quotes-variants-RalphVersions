import { Meta, StoryObj } from '@storybook/react';
import VideoItem from './video-item';

export default { component: VideoItem, title: 'Video Item' } as Meta;

export const Default: StoryObj<typeof VideoItem> = {
  args: {},
};
