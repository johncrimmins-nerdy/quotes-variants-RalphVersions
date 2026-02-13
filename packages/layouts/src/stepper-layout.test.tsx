import { render } from '@testing-library/react';
import StepperLayout from './stepper-layout';

describe('<StepperLayout />', () => {
  it('renders correctly', () => {
    const metadata = { description: '', indexable: false, title: 'title' };
    const { container } = render(
      <StepperLayout activeStep={1} metadata={metadata} path="test" totalSteps={2}>
        Checkout layout
      </StepperLayout>
    );

    expect(container).toMatchSnapshot();
  });
});
