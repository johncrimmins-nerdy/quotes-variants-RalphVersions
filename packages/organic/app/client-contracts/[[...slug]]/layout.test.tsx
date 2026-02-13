import { render, screen } from '@testing-library/react';
import Layout from './layout';

jest.mock('@nrdy-marketing-engine/footer/src/simple-footer', () => 'vt-simple-footer');
jest.mock('../../components/main', () => 'vt-main');
jest.mock('../../components/organic-header', () => 'vt-organic-header');

describe('Layout', () => {
  it('should render', () => {
    render(<Layout>children</Layout>);
    expect(document.querySelector('vt-simple-footer')).toBeInTheDocument();
    expect(document.querySelector('vt-main')).toBeInTheDocument();
    expect(document.querySelector('vt-organic-header')).toBeInTheDocument();
    expect(screen.getByText('children')).toBeInTheDocument();
  });
});
