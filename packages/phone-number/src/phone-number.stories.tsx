import { Meta, StoryObj } from '@storybook/react';
import PhoneNumber from './phone-number';

export default { component: PhoneNumber, title: 'PhoneNumber/PhoneNumber' } as Meta;

export const Default: StoryObj<typeof PhoneNumber> = {
  args: {
    phoneNumber: '8888880446',
  },
};
