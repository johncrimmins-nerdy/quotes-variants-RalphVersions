import { style } from '@vanilla-extract/css';

const header = style({
  position: 'sticky',
  top: 0,
  width: '100%',
  zIndex: 50,
});

const main = style({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
});

export { header, main };
