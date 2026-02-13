import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

const header = style({
  position: 'sticky',
  top: 0,
  width: '100%',
  zIndex: 50,
});

const main = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  overflow: 'clip',
});

const footer = style({
  backgroundColor: tokens.ref.palette.neutral[60],
});

export { footer, header, main };
