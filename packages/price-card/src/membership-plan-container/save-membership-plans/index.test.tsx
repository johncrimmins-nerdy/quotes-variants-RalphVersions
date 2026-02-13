import { render } from '@testing-library/react';
import SaveMembershipPlans from '.';

describe('SaveMembershipPlans', () => {
  it('should save membership plans to local storage', () => {
    const plans = [{ id: '1', name: 'Basic', price: 5 }] as any;
    render(<SaveMembershipPlans plans={plans} />);
    expect(window.localStorage.getItem('membershipPlans')).toEqual(JSON.stringify(plans));
  });
});
