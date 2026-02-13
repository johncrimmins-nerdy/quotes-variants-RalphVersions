import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { style } from '@vanilla-extract/css';

const grid = style({
  display: 'grid',
  gap: '1.5rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
    },
  },
});

const sessionReviews = style({
  backgroundColor: tokens.ref.palette.neutral[60],
  paddingBottom: '2rem',
  paddingTop: '0.5rem',
});

export { grid, sessionReviews };
