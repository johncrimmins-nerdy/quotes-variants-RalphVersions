import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { style, styleVariants } from '@vanilla-extract/css';

export const sectionBase = style({
  alignItems: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  justifyContent: 'center',
  minHeight: '80px',
  padding: '1rem',
  textAlign: 'center',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      flexDirection: 'row',
      gap: '1rem',
    },
  },
});

export const section = styleVariants({
  v1: [
    sectionBase,
    {
      backgroundColor: 'var(--secondary-color)',
      color: 'var(--secondary-contrast-color)',
    },
  ],
  v2: [
    sectionBase,
    {
      backgroundColor: `var(--background-color, ${tokens.ref.palette.primary[30]}, #4a4bb6)`,
      color: 'var(--text-color, #fff)',
    },
  ],
});

export const sticky = style({
  position: 'sticky',
  top: 'var(--header-height, 62px)',
});

export const svgV1 = style({
  scale: 0.75,
  color: '#fff',
});

export const svgV2 = style({
  scale: 0.75,
  color: 'var(--text-color, #fff)',
});

export const content = style({
  alignItems: 'center',
  display: 'flex',
  gap: '0.5rem',
});

export const getStartedButtonV2 = style({
  backgroundColor: 'var(--primary-color, #fff)',
  border: `1px solid var(${tokens.ref.palette.neutral[20]}, #4A425F)`,
  borderRadius: '9999px',
  color: `var(--secondary-color, ${tokens.ref.palette.neutral[5]}, #1d192c)`,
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
  },

  ':focus': {
    boxShadow: 'none',
    outline: '2px dashed',
    outlineColor: tokens.sys.color.text.primary,
    outlineOffset: '4px',
    transform: 'translateY(0)',
  },

  ':disabled': {
    backgroundColor: tokens.ref.palette.secondary[70],
    borderColor: 'transparent',
    boxShadow: 'none',
    color: tokens.ref.palette.secondary[60],
    transform: 'translateY(0)',
  },
});

export const getStartedButtonV1 = style({
  selectors: {
    '&&': {
      backgroundColor: 'var(--primary-contrast-color)',
      color: 'var(--primary-color)',
      fontFamily: 'inherit',
      fontSize: 'inherit',
      fontWeight: '600',
      height: '3rem',
      whiteSpace: 'nowrap',
    },
    '&&:hover': {
      backgroundColor: 'var(--primary-contrast-color)',
      color: 'var(--primary-color)',
    },
  },
});
