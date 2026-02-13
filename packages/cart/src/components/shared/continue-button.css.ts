import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { globalStyle, style } from '@vanilla-extract/css';

const button = style({
  selectors: {
    '&&': {
      marginTop: 'auto',
    },
  },
});

globalStyle(`${button}.MuiButton-containedSecondary.Mui-disabled`, {
  // TODO: these styles should be moved into Blueshift
  backgroundColor: `${tokens.ref.palette.secondary[60]}`,
  color: 'white',
});

const noButton = style({
  alignItems: 'center',
  display: 'flex',
  height: tokens.comp.button.height.default,
  justifyContent: 'center',
  marginTop: 'auto',
});

export { button, noButton };
