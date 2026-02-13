import { default as MuiAlert } from '@mui/material/Alert';
import { styled } from '@mui/material/styles';

const StyledMuiAlert = styled(MuiAlert)(({ theme }) => ({
  '&.MuiAlert-standardSuccess': {
    color: '#0D0C3C',
    backgroundColor: '#CEEBE6',
    borderRadius: '1rem',
  },
  '.MuiAlert-message': {
    display: 'flex',
    alignItems: 'center',
    fontWeight: 'bold',
    fontSize: '1rem',
    color: 'inherit',
  },
  display: 'flex',
}));

export default StyledMuiAlert;
