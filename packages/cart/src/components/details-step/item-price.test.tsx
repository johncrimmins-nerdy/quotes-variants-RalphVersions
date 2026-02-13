import { render } from '@testing-library/react';
import ItemPrice from './item-price';

describe('<ItemPrice />', () => {
  it('renders the price', () => {
    const { getByText } = render(<ItemPrice currencyCode="USD" duration={1} priceCents={100} />);
    expect(getByText('$1')).toBeInTheDocument();
  });

  it('renders the price with a different currency', () => {
    const { getByText } = render(<ItemPrice currencyCode="GBP" duration={1} priceCents={100} />);
    expect(getByText('£1')).toBeInTheDocument();
  });

  it('renders the price with a different price', () => {
    const { getByText } = render(<ItemPrice currencyCode="USD" duration={1} priceCents={200} />);
    expect(getByText('$2')).toBeInTheDocument();
  });

  it('renders the price with a different price and currency', () => {
    const { getByText } = render(<ItemPrice currencyCode="GBP" duration={1} priceCents={200} />);
    expect(getByText('£2')).toBeInTheDocument();
  });

  it('renders same font size when prop is set', () => {
    const { getByText } = render(
      <ItemPrice currencyCode="USD" duration={'7 months'} priceCents={200} sameFontSize={true} />
    );
    expect(getByText('$2 7 months')).toBeInTheDocument();
  });

  it('reenders price point to 2 decimal places', () => {
    const { getByText } = render(<ItemPrice currencyCode="USD" duration={1} priceCents={150} />);
    expect(getByText('$1.50')).toBeInTheDocument();
  });
});
