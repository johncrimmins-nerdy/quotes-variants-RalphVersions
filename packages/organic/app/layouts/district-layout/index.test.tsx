import { render, screen } from '@testing-library/react';
import DistrictLayout from '.';

jest.mock('@nrdy-marketing-engine/navbar/src/navbar', () => 'vt-navbar');
jest.mock('../../components/organic-header', () => 'vt-organic-header');

describe('DistrictLayout', () => {
  it('renders', () => {
    const { container } = render(<DistrictLayout>children</DistrictLayout>);
    expect(screen.getByText('children')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
