import { render } from '@testing-library/react';
import LeadFormHeadsImage from '.';

describe('LeadFormHeadsImage', () => {
  it('renders the lead form image', async () => {
    const { container } = render(<LeadFormHeadsImage />);
    expect(container).toMatchSnapshot();
  });
});
