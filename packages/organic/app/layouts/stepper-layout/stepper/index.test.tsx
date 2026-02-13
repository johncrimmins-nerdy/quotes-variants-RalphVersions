import { render } from '@testing-library/react';
import Stepper from '.';

jest.mock('@nrdy-marketing-engine/navbar/src/stepper-navbar', () => 'vt-stepper-navbar');

describe('Stepper', () => {
  it('should render', () => {
    render(<Stepper />);
    expect(document.querySelector('vt-stepper-navbar')).toBeInTheDocument();
  });
});
