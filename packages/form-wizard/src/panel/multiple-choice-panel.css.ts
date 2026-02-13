import { globalStyle, style } from '@vanilla-extract/css';
const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

const button = style({
  flex: '1',
});

const optionsContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  marginTop: '1.5rem',
  width: '100%',
});

const choiceContainer = style({
  alignItems: 'center',
  display: 'flex',
  margin: 'auto',
  width: 'calc(100% - 3.125rem)',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      margin: 'initial',
      width: '350px',
    },
  },
});

const buttonWithIcon = style({
  alignItems: 'center',
  display: 'flex',
  justifyContent: 'spaceBetween',
  position: 'relative',
});

const layout = style({
  display: 'flex',
  flexDirection: 'column',
  maxWidth: '100%',
  overflow: 'hidden',
  marginBottom: 'auto',
});

const centeredLayout = style({
  marginBottom: '4.5rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      alignItems: 'center',
    },
  },
});

const heading = style({});

globalStyle(`${heading} > h3`, {
  fontWeight: 500,
});

globalStyle(`${heading} > h1`, {
  lineHeight: '1.25',
  '@media': {
    [`(max-width: ${screens.md})`]: {
      fontSize: '1.5rem',
    },
  },
});

export {
  button,
  buttonWithIcon,
  centeredLayout,
  choiceContainer,
  heading,
  layout,
  optionsContainer,
};
