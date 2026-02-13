import { render, screen } from '@testing-library/react';
import Layout from '.';

jest.mock('@nrdy-marketing-engine/footer/src/simple-footer', () => 'vt-simple-footer');
jest.mock('@nrdy-marketing-engine/navbar/src/stepper-navbar', () => 'vt-stepper');

describe('Layout', () => {
  it('should render', () => {
    render(<Layout>Test</Layout>);
    expect(screen.getByText('Test')).toBeInTheDocument();
    expect(document.querySelector('vt-simple-footer')).toBeInTheDocument();
    expect(document.querySelector('vt-stepper')).toBeInTheDocument();
  });
});
