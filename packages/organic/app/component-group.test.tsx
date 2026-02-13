import { render, screen } from '@testing-library/react';
import ComponentGroup from './component-group';

describe('<ComponentGroup />', () => {
  it('should render children', () => {
    render(<ComponentGroup>children</ComponentGroup>);
    expect(screen.getByText('children')).toBeInTheDocument();
  });
});
