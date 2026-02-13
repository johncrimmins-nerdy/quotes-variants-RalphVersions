import Button from '@blueshift-ui/core/dist/components/button';
import HomeIcon from '@mui/icons-material/Home';
import { Avatar, Box, Typography, styled } from '@mui/material';
import {
  UserContextInterface,
  useUserContext,
} from '@nrdy-marketing-engine/server/src/user/context';
import { ThemeProvider } from '@nrdy-marketing-engine/theming';
import SvgLogo from '../logo-textless.svg?svgr';

type Student = UserContextInterface['user']['students'][0];

const NavBox = styled(Box)({
  alignItems: 'center',
  display: 'flex',
  gap: '.75rem',
  justifyContent: 'end',
  marginLeft: 'auto',
});

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  backgroundColor: theme.palette.sapphire.main,
  fontSize: '.875rem',
  height: 32,
  width: 32,
}));

const LearningLabText = styled(Typography)(({ theme }) => ({
  borderLeft: '1px solid',
  fontSize: '1rem',
  fontWeight: 'bold',
  letterSpacing: '0.03125rem',
  lineHeight: 1,
  marginLeft: '0.5rem',
  paddingLeft: '0.5rem',
}));

const initials = ({ first_name, last_name }: Student) =>
  [first_name?.[0], last_name?.[0]]
    .filter((n) => n)
    .join('')
    .toUpperCase();

function StudentNavbar() {
  const userContext = useUserContext();
  const activeLearner = userContext.user.students[0];

  return (
    <ThemeProvider>
      <nav className="top-0 left-0 right-0 z-10 bg-white dark:bg-[#153154] dark:text-white flex p-4 md:px-6 shadow items-center">
        <a href="/learning-lab">
          <SvgLogo aria-label="Varsity Tutors" className="w-6 h-6" viewBox="0 0 48 48" />
        </a>
        <LearningLabText>Learning Lab</LearningLabText>
        <NavBox>
          <Button
            color="primary"
            href="/learning-lab"
            sx={{ alignItems: 'center', fontSize: '15px', height: '40px' }}
            variant="outlined"
          >
            <HomeIcon sx={{ height: '18px', width: '18px' }} />
            <Typography marginLeft="2px">Go Home</Typography>
          </Button>
          <StyledAvatar>{initials(activeLearner)}</StyledAvatar>
          <Typography sx={{ display: { md: 'block', xs: 'none' } }}>
            {activeLearner.first_name}
          </Typography>
        </NavBox>
      </nav>
    </ThemeProvider>
  );
}

export default StudentNavbar;
