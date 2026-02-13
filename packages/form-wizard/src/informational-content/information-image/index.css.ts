import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { style } from '@vanilla-extract/css';

const imageContainer = style({
  bottom: '2rem',
  width: '100%',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      top: '2rem',
    },
  },
});

export { imageContainer };
