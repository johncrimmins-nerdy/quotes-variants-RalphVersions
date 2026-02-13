import { AlertProps as MuiAlertProps } from '@mui/material/Alert';
import CheckCircle from '../assets/check-circle.svg?svgr';
import StyledMuiAlert from '../styled-elements/alert';

function Alert(props: MuiAlertProps) {
  return <StyledMuiAlert iconMapping={{ success: <CheckCircle /> }} {...props} />;
}

export default Alert;
