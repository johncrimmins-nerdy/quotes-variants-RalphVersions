import WelcomeFirstLearnerForm from '@nrdy-marketing-engine/learner-forms/src/welcome-first-learner-form';
import { UserProvider } from '@nrdy-marketing-engine/server/src/user/context';
import ThemeProvider from '@nrdy-marketing-engine/theming/src/theme-provider';
import { Metadata } from 'next';

export const metadata: Metadata = {
  description: 'Welcome to Varsity Tutors',
  openGraph: {
    images: [
      'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
    ],
  },
  robots: 'noindex, nofollow',
  title: 'Welcome',
};

export default function WelcomePage() {
  return (
    <ThemeProvider>
      <UserProvider>
        <WelcomeFirstLearnerForm thankYouAlert />
      </UserProvider>
    </ThemeProvider>
  );
}
