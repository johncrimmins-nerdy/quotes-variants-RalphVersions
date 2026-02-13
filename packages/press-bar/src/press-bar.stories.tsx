import { Meta, StoryObj } from '@storybook/react';
import PressBar from './press-bar';

export default { component: PressBar, title: 'Bar/Press Bar' } as Meta;

export const Default: StoryObj<typeof PressBar> = {
  args: {
    imagesHeading: 'Featured By',
    textPairHeading: 'Tutors From',
    images: [
      {
        url: 'https://llt.imgix.net/v1/1658500874-mastercard.svg',
        alt: 'Mastercard',
      },
      {
        url: 'https://llt.imgix.net/v1/1658500871-american-express.svg',
        alt: 'American Express',
      },
      {
        url: 'https://llt.imgix.net/v1/1658500876-visa-2.svg',
        alt: 'Visa',
      },
      {
        url: 'https://llt.imgix.net/v1/1658500869-jcb.svg',
        alt: 'JCB',
      },
    ],
    textPairs: [
      {
        textTitle: 'Yale',
        subtext: 'University',
      },
      {
        textTitle: 'Princeton',
        subtext: 'University',
      },
      {
        textTitle: 'Stanford',
        subtext: 'University',
      },
      {
        textTitle: 'Cornell',
        subtext: 'University',
      },
    ],
  },
};
