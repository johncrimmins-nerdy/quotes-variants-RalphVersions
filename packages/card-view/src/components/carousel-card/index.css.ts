import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { globalStyle, keyframes, style } from '@vanilla-extract/css';

export const eyebrow = style({
  display: 'block',
  fontSize: '0.875rem',
  fontWeight: 400,
  letterSpacing: '0.05em',
  marginBottom: '0.25rem',
  textTransform: 'none',
});

const card = style({
  // main styling to match the MUI version
  backgroundColor: 'white',
  borderRadius: '1rem',
  boxShadow: 'rgba(0, 0, 0, 0.1) 0px 2px 2px 0px',
  display: 'flex',
  flexDirection: 'column',
  fontSize: '0.875rem',
  justifyContent: 'flex-start',
  overflow: 'hidden',
  padding: '1rem',
  textAlign: 'left',
  transition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
  width: '280px',
});

const clickable = style({
  // a clickable card behaves like a link/button, so needs a pointer and hover effect
  cursor: 'pointer',

  ':hover': {
    boxShadow: 'rgba(0, 0, 0, 0.2) 0px 4px 5px 0px',
  },
});

const title = style({
  fontSize: '1.125rem',
  fontWeight: 600,
  lineHeight: 1.33,
});

const body = style({});

const footer = style({
  // auto-margin pushes the footer to the bottom of the card
  marginTop: 'auto',
  paddingTop: '1rem',
});

globalStyle(`${title} + ${body}`, {
  marginTop: '.5rem',
});

const imageContainer = style({
  backgroundColor: '#ddd',
  height: '150px',
  margin: '-1rem -1rem 1rem -1rem',
  position: 'relative',
});

globalStyle(`${imageContainer} img`, {
  objectFit: 'cover',
});

globalStyle(`${card} a`, {
  // any <a> tags rendered inside the card should look and behave like links
  // TODO: since we keep repeating this styling, we might want to consider extracting it
  // to a shared component or styles file
  color: tokens.ref.palette.secondary[0],
  textDecoration: 'none',
});

globalStyle(`${card} a:hover, ${clickable}:hover a`, {
  textDecoration: 'underline',
});

const skeletonAnimation = keyframes({
  '0%': {
    backgroundPosition: '100% 0',
  },
  '100%': {
    backgroundPosition: '-100% 0',
  },
});

const skeleton = style({
  // skeleton is rendered as two rectangles with an animating gradient background
  height: '3em',
  position: 'relative',
  width: '100%',

  // add a rectangle
  ':before': {
    top: 0,
    width: '75%',
  },

  // add a second shorter rectangle just below
  ':after': {
    animationDelay: '0.5s',
    top: '2em',
    width: '50%',
  },

  selectors: {
    '&:before, &:after': {
      // the main animation styling for both the before and after rectangles
      animation: '1.5s ease-in-out infinite',
      animationName: skeletonAnimation,
      background: `linear-gradient(90deg, #ddd 0, ${tokens.ref.palette.neutral[50]} 50%, #ddd 100%)`,
      backgroundColor: `${tokens.ref.palette.neutral[50]}`,
      backgroundSize: '200% 100%',
      content: '""',
      height: '1em',
      left: '0',
      position: 'absolute',
    },
  },
});

export { body, card, clickable, footer, imageContainer, skeleton, title };
