import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { globalStyle, style } from '@vanilla-extract/css';

const bottomCta = style({});

globalStyle(`${bottomCta} > a > div`, {
  color: tokens.ref.palette.secondary[0],
});

export { bottomCta };
