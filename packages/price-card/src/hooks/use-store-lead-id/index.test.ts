import { renderHook } from '@testing-library/react';
import useStoreLeadId from '.';

describe('useStoreLeadId', () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  it('stores leadId in localStorage', () => {
    const leadId = '123-abc';
    renderHook(() => useStoreLeadId({ leadId }));

    expect(window.localStorage.getItem('vt-nme_leadId')).toBe(leadId);
  });

  it('does not store leadId in localStorage if leadId is undefined', () => {
    renderHook(() => useStoreLeadId({ leadId: undefined }));

    expect(window.localStorage.getItem('vt-nme_leadId')).toBeNull();
  });
});
