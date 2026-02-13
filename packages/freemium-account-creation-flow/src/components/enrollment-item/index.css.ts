import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

export const wrapper = style({
  border: '1px solid',
  borderColor: tokens.ref.palette.primary[0],
  borderRadius: '0.25rem',
  boxSizing: 'content-box',
  display: 'flex',
  flexDirection: 'column',
  fontSize: '0.875rem',
  justifyContent: 'center',
  minHeight: '5rem',
  padding: '1rem',
  position: 'relative',
});

export const wrapperWithImage = style({
  paddingLeft: '7rem',
});

export const image = style({
  height: '5rem',
  left: '1rem',
  marginTop: '-2.5rem',
  objectFit: 'cover',
  position: 'absolute',
  top: '50%',
  width: '5rem',
});

export const heading = style({
  fontWeight: 'bold',
  lineHeight: 1.2,
});

export const date = style({
  fontSize: '0.875em',
  marginTop: '0.125rem',
});
