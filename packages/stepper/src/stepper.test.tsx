import { render } from '@testing-library/react';
import Stepper from './stepper';

describe('<Stepper />', () => {
  it('renders the stepper with first two steps active', async () => {
    render(<Stepper initialStep={1} initialTotalSteps={4} />);

    expect(document.querySelectorAll('li')[0].getAttribute('aria-current')).toBeNull();
    expect(document.querySelectorAll('li')[1].getAttribute('aria-current')).toBe('step');
    expect(document.querySelectorAll('li')[2].getAttribute('aria-current')).toBeNull();
  });
});
