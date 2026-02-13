'use client';

import { useEffect } from 'react';
import { MembershipPlan } from '../../types';

function SaveMembershipPlans({ plans }: { plans: MembershipPlan[] }) {
  useEffect(() => {
    window.localStorage.setItem('membershipPlans', JSON.stringify(plans));
  }, [plans]);
  return null;
}

export default SaveMembershipPlans;
