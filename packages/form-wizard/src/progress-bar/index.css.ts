import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';
const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

export const progressBar = style({
  marginBottom: '10px',
});

export const progressText = style({
  color: tokens.ref.palette.primary[0],
  fontSize: '1rem',
  fontWeight: 'bold',
  textAlign: 'center',
  textTransform: 'uppercase',
});

export const progressContainer = style({
  '@media': {
    [`(min-width: ${screens.md})`]: {
      marginBottom: '30px',
      maxWidth: '400px',
    },
  },
  marginBottom: '10px',
  width: '100%',
});

export const placeholderProgressBar = style({
  backgroundColor: 'rgb(181, 181, 195)',
  display: 'block',
  height: '4px',
  overflow: 'hidden',
  position: 'relative',
});

export const placeholderProgressBarContainer = style([
  progressContainer,
  {
    height: '38px',
  },
]);
