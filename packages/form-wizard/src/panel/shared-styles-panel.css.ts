import { globalStyle, style } from '@vanilla-extract/css';
const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

const heading = style({});

globalStyle(`${heading} > h1`, {
  '@media': {
    [`(max-width: ${screens.md})`]: {
      fontSize: '1.5rem',
    },
  },
});

export { heading };
