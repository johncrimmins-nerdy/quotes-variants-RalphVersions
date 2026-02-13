import { style } from '@vanilla-extract/css';
const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

const menuBox = style({
  display: 'flex',
  flexDirection: 'row',
  maxWidth: '66.375rem',

  '@media': {
    [`(max-width: ${parseInt(screens.md) + 1}px)`]: {
      justifyContent: 'space-evenly',
    },
  },
});

export { menuBox };
