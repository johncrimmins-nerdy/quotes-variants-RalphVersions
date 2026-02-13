import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { style } from '@vanilla-extract/css';

export const main = style({
  backgroundColor: tokens.ref.palette.neutral[50],
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  justifyContent: 'center',
});

export const footer = style({
  backgroundColor: tokens.ref.palette.neutral[50],
});

export const centeredPaper = style({
  alignSelf: 'stretch',
  backgroundColor: 'white',
  borderRadius: 0,
  boxShadow: '0 1px 1px rgba(0, 0, 0, 0.1)',
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  justifyContent: 'center',
  padding: '.5rem 1.5rem 1.5rem',
  position: 'relative',
  width: '100%',
  zIndex: 10,

  '@media': {
    [`(min-width: ${screens.md})`]: {
      alignSelf: 'auto',
      borderRadius: '1rem',
      boxShadow:
        '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
      margin: '1rem auto',
      maxWidth: '400px',
      minHeight: 'calc(min(500px, 100vh - 240px))',
      padding: '2rem',
    },
  },
});
