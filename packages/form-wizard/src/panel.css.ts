import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { keyframes, style } from '@vanilla-extract/css';

const panel = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  margin: '0 0.75rem',
  padding: '10px 0',
  position: 'relative',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      justifyContent: 'flex-start',
      padding: '3rem 0',
      width: 'calc(100vw - 1rem)',
    },
    [`(min-width: ${screens.lg})`]: {
      marginLeft: 'auto',
      marginRight: 'auto',
      width: '1000px',
    },
    [`(min-width: ${screens.xl})`]: {
      padding: '4.5rem 0',
    },
  },
});

const panelWithoutProgressBar = style({
  padding: '3rem 0',
});

const panelWithImage = style({
  minHeight: 'calc(600px + 2rem)',
  paddingBottom: '0',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      minHeight: 'calc(620px + 3rem)',
    },
    [`(min-width: ${screens.xl})`]: {
      minHeight: 'calc(620px + 4.5rem)',
    },
  },
});

const panelWithInformationalContent = style({
  '@media': {
    [`(min-width: ${screens.md})`]: {
      paddingBottom: '140px',
    },
    [`(min-width: ${screens.xl})`]: {
      paddingBottom: '160px',
    },
  },
});

const revealFromLeft = keyframes({
  '0%': {
    opacity: 0,
    width: '0%',
  },
  '100%': {
    opacity: 1,
    width: '100%',
  },
});

const revealAnimation = style({
  animation: `${revealFromLeft} 1s ease-out forwards`,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
});

export {
  panel,
  panelWithImage,
  panelWithInformationalContent,
  panelWithoutProgressBar,
  revealAnimation,
};
