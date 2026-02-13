import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { globalStyle, keyframes, style } from '@vanilla-extract/css';

const container = style({
  display: 'flex',
  justifyContent: 'center',
  paddingBottom: '2rem',
});

const expandAnimation = keyframes({
  from: { transform: 'scaleY(0)' },
  to: { transform: 'scaleY(1)' },
});

const expandableText = style({
  animation: `${expandAnimation} 0.5s ease forwards`,
  overflow: 'hidden',
  transformOrigin: 'top',
});

const readMoreLink = style({
  color: tokens.ref.palette.secondary[0],
  cursor: 'pointer',
  padding: '0 2.5rem',
  paddingBottom: '2rem',
  position: 'absolute',
  textDecoration: 'underline',
});

const centered = style({
  textAlign: 'center',
});

const dropdownArrow = style({
  left: '-4.6875rem',
  top: '2rem',
});

globalStyle(`${container}:hover .${dropdownArrow}`, {
  top: '2.5rem',
});

export { centered, container, dropdownArrow, expandableText, readMoreLink };
