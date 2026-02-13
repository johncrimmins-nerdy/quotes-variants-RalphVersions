'use client';

import * as styles from './index.css';

import TextField from '@blueshift-ui/inputs/dist/components/text-field';
import { Typography } from '@mui/material';
import ContinueButton from '@nrdy-marketing-engine/cart/src/components/shared/continue-button';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

function resetPasswordForEmail(email: string) {
  const formdata = new FormData();
  formdata.append('user[email]', email);

  return fetch(`${process.env.NEXT_PUBLIC_VT_WWW_ENDPOINT}/passwords/reset`, {
    body: formdata,
    method: 'POST',
    mode: 'no-cors',
  });
}

function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [view, setView] = useState<'form' | 'linkSent'>('form');

  const handleSubmit = () => resetPasswordForEmail(email).then(() => setView('linkSent'));

  const viewConfig = {
    form: {
      ctaAction: handleSubmit,
      ctaText: 'Send reset link',
      subtitle:
        'To reset your password, please enter your e-mail address. A password reset link will be emailed to you.',
      title: 'Forgot your password?',
    },
    linkSent: {
      ctaAction: router.back,
      ctaText: 'Go back',
      subtitle:
        'An email that will allow you to complete your password change has been sent to the account owner.',
      title: 'Reset link sent',
    },
  };

  return (
    <>
      <h1 className={styles.title}>{viewConfig[view].title}</h1>
      <Typography sx={{ mb: 0 }} variant="body1">
        {viewConfig[view].subtitle}
      </Typography>
      {view === 'form' && (
        <TextField
          fullWidth
          label="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
          sx={{ margin: '1em 0' }}
          type="email"
          value={email}
        />
      )}
      <ContinueButton loading={false} onClick={viewConfig[view].ctaAction}>
        {viewConfig[view].ctaText}
      </ContinueButton>
    </>
  );
}

export default ForgotPasswordForm;
