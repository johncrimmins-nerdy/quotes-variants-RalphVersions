import { render } from '@testing-library/react';
import Page from './page';

describe('<Page/>', () => {
  it('should render', () => {
    const { getByText } = render(<Page />);
    expect(getByText('Healthy')).toBeInTheDocument();
  });
});
