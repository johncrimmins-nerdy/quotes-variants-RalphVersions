import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

const stepper = style({
  alignItems: 'center',
  display: 'flex',
});

const step = style({
  backgroundColor: 'white',
  border: `1px solid ${tokens.ref.palette.secondary[0]}`,
  borderRadius: '50%',
  height: 14,
  margin: '0 9px',
  transition: 'all 0.5s',
  width: 14,
});

const activeStep = style({
  boxShadow: '0px 0px 0px 4px #D9CBBD',
  padding: 0,
});

const completedStep = style({
  backgroundColor: tokens.ref.palette.primary[80],
});

export { activeStep, completedStep, step, stepper };
