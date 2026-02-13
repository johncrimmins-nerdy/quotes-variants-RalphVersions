'use client';

import { Button } from '@nrdy-marketing-engine/button';
import { useShowFirstLeadForm } from '@nrdy-marketing-engine/use-show-first-lead-form';
import { ComponentProps, useCallback } from 'react';

function scrollWindowToTop() {
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0);
}

// TODO: Extract and refactor into reusable package
export default function GetStartedButton({
  children = 'Get started',
  target,
  variant = 'primary',
  ...props
}: ComponentProps<typeof Button>) {
  const { showFirstLeadForm } = useShowFirstLeadForm();

  const onGetStartedClick = useCallback(() => {
    showFirstLeadForm();
    scrollWindowToTop();
  }, [showFirstLeadForm]);

  return (
    <Button onClick={!target && onGetStartedClick} target={target} variant={variant} {...props}>
      {children}
    </Button>
  );
}
