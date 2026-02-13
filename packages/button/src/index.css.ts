import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { style, styleVariants } from '@vanilla-extract/css';

export const v2Button = style({
  backgroundColor: '#4a4bb6',
  border: `1px solid var(${tokens.ref.palette.neutral[20]}, #4A425F)`,
  borderRadius: '9999px',
  color: 'white',
  fontFamily: 'var(--font-sans, HelveticaNeue), Helvetica Neue, Helvetica, Roboto, sans-serif',
  fontSize: '16px',
  fontWeight: 500,
  padding: '8px 24px',
  textAlign: 'center',
  transition:
    'box-shadow 300ms cubic-bezier(0.5, 2.5, 0.7, 0.7), transform 300ms cubic-bezier(0.5, 2.5, 0.7, 0.7);',

  '@media': {
    [`(max-width: ${screens.md})`]: {
      padding: '16px 24px',
    },
  },

  ':hover': {
    boxShadow: `${tokens.ref.palette.primary[0]} 0px 4px 0px`,
    transform: 'translateY(-4px)',
    backgroundColor: '#1d192c',
    color: 'white',
  },

  ':focus': {
    boxShadow: 'none',
    outline: '2px dashed',
    outlineColor: tokens.sys.color.text.primary,
    outlineOffset: '4px',
    transform: 'translateY(0)',
    backgroundColor: '#1d192c',
  },

  ':disabled': {
    backgroundColor: tokens.ref.palette.secondary[70],
    borderColor: 'transparent',
    boxShadow: 'none',
    color: tokens.ref.palette.secondary[60],
    transform: 'translateY(0)',
  },
});
