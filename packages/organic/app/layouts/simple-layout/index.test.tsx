import { render, screen } from '@testing-library/react';
import SeoLayout from '.';

jest.mock(
  '@nrdy-marketing-engine/layouts/src/header-height-observer',
  () => 'vt-header-height-observer'
);

jest.mock('@nrdy-marketing-engine/navbar/src/navbar', () => 'vt-navbar');
jest.mock('@nrdy-marketing-engine/footer/src/simple-footer', () => 'vt-simple-footer');
jest.mock('../../components/organic-header', () => 'vt-organic-header');

describe('OrganicLayout', () => {
  it('should render', () => {
    const { container } = render(<SeoLayout>children</SeoLayout>);
    expect(screen.getByText('children')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
