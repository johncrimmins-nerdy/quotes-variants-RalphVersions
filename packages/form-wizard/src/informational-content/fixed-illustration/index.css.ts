import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { style } from '@vanilla-extract/css';

const image = style({
  maxWidth: '65%',
  marginBottom: '0.25rem',
  marginTop: '0.375rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      maxWidth: '32%',
      marginBottom: '0.75rem',
      marginTop: '0.875rem',
    },
  },
});

export { image };
