import { getByText, render } from '@testing-library/react';
import CardViewGrid from '.';

describe('CardViewGrid', () => {
  it('renders a grid with children', () => {
    const { container } = render(<CardViewGrid items={[<div>One</div>, <div>Two</div>]} />);

    expect(getByText(container, 'One')).toBeTruthy();
    expect(getByText(container, 'Two')).toBeTruthy();
  });
});
