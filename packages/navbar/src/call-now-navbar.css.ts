const { screens } = require('@nrdy-marketing-engine/theming/src/screens');
import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { globalStyle, style } from '@vanilla-extract/css';

const svgContainerStyle = style({});

globalStyle(`${svgContainerStyle} g, ${svgContainerStyle} ellipse, ${svgContainerStyle} path`, {
  '@media': {
    [`(min-width: ${parseInt(screens.xl)}px)`]: {
      fill: tokens.ref.palette.primary[100],
    },
  },
});

export { svgContainerStyle };
