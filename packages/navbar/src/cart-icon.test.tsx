import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import CartIcon from './cart-icon';

describe('CartIcon Component', () => {
  it('should render an svg with link', async () => {
    const { container } = render(<CartIcon />);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('a svg').length).toEqual(1);
  });
});
