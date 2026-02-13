import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';
const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

const graySection = style({
  backgroundColor: tokens.ref.palette.neutral[60],
  width: '100%',
});

const styledHeading = style({
  fontSize: '1.5em',
  fontWeight: '300',
  paddingBottom: '0.5rem',
  paddingTop: '1rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      fontSize: '2em',
    },
  },
});

const linkBlocks = style({
  backgroundColor: tokens.ref.palette.neutral[60],
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  paddingBottom: '1rem',
  paddingTop: '2rem',
});

export { graySection, linkBlocks, styledHeading };
