import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

export const greenAlert = style({
  alignItems: 'center',
  backgroundColor: tokens.ref.palette.green[90],
  border: '1px solid',
  borderColor: tokens.ref.palette.green[0],
  borderRadius: '0.75rem',
  display: 'flex',
  gap: '0.5rem',
  marginBottom: '1.5rem',
  padding: '15px',
  width: '100%',
});
