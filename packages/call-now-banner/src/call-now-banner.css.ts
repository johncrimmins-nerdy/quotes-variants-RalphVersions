import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { style } from '@vanilla-extract/css';

const navWithChildren = style({
  '@media': {
    [`(min-width: ${screens.md})`]: {
      margin: 0,
      width: 'calc(100vw - 1rem)',
    },
    [`(min-width: ${screens.lg})`]: {
      marginLeft: 'auto',
      marginRight: 'auto',
      width: '1000px',
    },
  },
  alignItems: 'center',
  justifyContent: 'space-between',
  margin: '0 0.75rem',
});

export { navWithChildren };
