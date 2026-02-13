import { render } from '@testing-library/react';
import PriceCardItem from './price-card-item';

describe('PriceCardItem', () => {
  it('renders as paper', async () => {
    const { container } = render(<PriceCardItem />);
    expect(container).toMatchSnapshot();
  });

  it('renders as a button', async () => {
    const handleClick = jest.fn();

    const { container } = render(<PriceCardItem onClick={handleClick} />);
    expect(container).toMatchSnapshot();
  });
});
