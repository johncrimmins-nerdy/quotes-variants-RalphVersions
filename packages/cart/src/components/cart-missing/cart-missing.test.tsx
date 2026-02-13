import { render } from '@testing-library/react';
import CartMissing from './cart-missing';

describe('<CartMissing />', () => {
  // it renders all the test of cart missing & the cta leading to home page

  it('renders all the test of cart missing & the cta leading to home page', () => {
    const { getByText, getByRole } = render(<CartMissing />);

    expect(getByText('Sorry,')).toBeInTheDocument();
    expect(getByText("we're unable to complete checkout.")).toBeInTheDocument();
    expect(
      getByText('There was a problem with the item you attempted to purchase.')
    ).toBeInTheDocument();
    expect(
      getByText('Please return to the home page and try checking out again.')
    ).toBeInTheDocument();

    expect(getByRole('link', { name: 'Return to home' })).toBeInTheDocument();
  });
});
