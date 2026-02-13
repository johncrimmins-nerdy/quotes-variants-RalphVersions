import ThemeProvider from '@nrdy-marketing-engine/theming/src/theme-provider';
import { Metadata } from 'next';
import ForgotPasswordForm from './forgot-password-form';

export const metadata: Metadata = {
  description: 'Reset your Varsity Tutors password',
  title: 'Forgot my password',
};

export default function ForgotMyPassword() {
  return (
    <ThemeProvider>
      <ForgotPasswordForm />
    </ThemeProvider>
  );
}
