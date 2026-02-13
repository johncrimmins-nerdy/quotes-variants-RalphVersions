import { render } from '@testing-library/react';
import Phone from './phone-number';

describe('Phone', () => {
  it('renders a formatted phone number', () => {
    let container = render(<Phone phoneNumber="8888880446" />).container;
    expect(container.textContent).toEqual('(888) 888-0446');

    container = render(<Phone phoneNumber="+18888880446" />).container;
    expect(container.textContent).toEqual('+1 (888) 888-0446');
  });

  it('renders a formatted uk phone number', () => {
    const container = render(<Phone phoneNumber="+442033229665" />).container;
    expect(container.textContent).toEqual('020 3322 9665');
  });

  it('renders nothing if the phone number is not supported', () => {
    const container = render(<Phone phoneNumber="blah" />).container;
    expect(container.textContent).toEqual('');
  });
});
