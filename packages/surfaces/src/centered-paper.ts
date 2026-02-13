import { Paper, styled } from '@mui/material';

const CenteredPaper = styled(Paper)(({ theme }) => ({
  alignSelf: 'stretch',
  borderRadius: 0,
  boxShadow: '0 1px 1px rgba(0, 0, 0, 0.1)',
  color: theme.palette.text.primary,
  display: 'flex',
  flexDirection: 'column',
  height: '80vh',
  justifyContent: 'center',
  padding: '.5rem 1.5rem 1.5rem',
  position: 'relative',
  width: '100%',
  zIndex: 10,
  [theme.breakpoints.up('md')]: {
    alignSelf: 'auto',
    borderRadius: '1rem',
    boxShadow:
      '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
    margin: '1rem',
    maxWidth: '400px',
    minHeight: 'calc(min(500px, 100vh - 240px))',
    padding: '2rem',
  },
}));

export default CenteredPaper;
