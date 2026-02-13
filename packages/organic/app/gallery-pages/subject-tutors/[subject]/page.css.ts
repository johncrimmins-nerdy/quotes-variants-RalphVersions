import { style } from '@vanilla-extract/css';

const getStartedBox = style({
  display: 'flex',
  justifyContent: 'center',
  marginBottom: '1.5rem',
  marginTop: '1.5rem',
});

const textContentBox = style({
  lineHeight: '1.625rem',
  marginTop: '2rem',
});

export { getStartedBox, textContentBox };
