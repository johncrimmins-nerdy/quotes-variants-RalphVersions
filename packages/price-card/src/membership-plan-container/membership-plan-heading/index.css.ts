import { style } from '@vanilla-extract/css';

const heading = style({
  fontSize: '40px',
  fontWeight: 'bold',
  lineHeight: 1.125,
});

const body = style({
  marginTop: '1rem',
});

export { body, heading };
