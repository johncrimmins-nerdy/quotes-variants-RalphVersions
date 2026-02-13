import { style } from '@vanilla-extract/css';
const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

const gallery = style({
  alignItems: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
});

const topHeadingBox = style({
  '@media': {
    [`(max-width: ${parseInt(screens.md) + 1}px)`]: {
      justifyContent: 'center',
    },
  },
  display: 'flex',
  flexDirection: 'row',
});

export { gallery, topHeadingBox };
