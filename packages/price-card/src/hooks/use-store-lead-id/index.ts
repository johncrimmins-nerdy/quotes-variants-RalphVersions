'use client';

import { useEffect } from 'react';

interface UseStoreLeadIdProps {
  leadId?: string;
}

function useStoreLeadId({ leadId }: UseStoreLeadIdProps) {
  useEffect(() => {
    if (leadId) {
      window.localStorage.setItem('vt-nme_leadId', leadId);
    }
  }, [leadId]);
}

export default useStoreLeadId;
