import { fireEvent, render } from '@testing-library/react';
import RadioDropdown from '.';
import AmexIcon from '../../payment-forms/src/amex.svg?svgr';
import MasterCardIcon from '../../payment-forms/src/master-card.svg?svgr';
import PaypalIcon from '../../payment-forms/src/paypal.svg?svgr';
import VisaIcon from '../../payment-forms/src/visa.svg?svgr';
import { RadioDropdownItemProps } from './index';

const testItems = [
  {
    label: 'Credit card',
    content: <div>Content 1</div>,
    icons: [<AmexIcon alt="Amex" />, <VisaIcon alt="Visa" />, <MasterCardIcon alt="MasterCard" />],
  },
  {
    label: 'PayPal',
    content: <div>Content 2</div>,
    icons: [<PaypalIcon />],
  },
] as RadioDropdownItemProps[];

describe('<RadioDropdown />', () => {
  it('renders correctly', () => {
    const { container } = render(<RadioDropdown items={testItems} />);

    expect(container).toMatchSnapshot();
  });

  it('renders radio dropdowns all collapsed by default', () => {
    const { getByText } = render(<RadioDropdown items={testItems} />);
    expect(getByText('Content 1')).not.toBeVisible();
    expect(getByText('Content 2')).not.toBeVisible();
  });

  it('handles radio option click and displays content', () => {
    const { getByText } = render(<RadioDropdown items={testItems} />);
    expect(getByText('Content 1')).not.toBeVisible();

    fireEvent.click(getByText('Credit card'));
    expect(getByText('Content 1')).toBeVisible();
    expect(getByText('Content 2')).not.toBeVisible();
  });
});
