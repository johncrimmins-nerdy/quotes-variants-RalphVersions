import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import Billboard from './billboard';

jest.mock('next/image', () => 'vt-image');
jest.mock('./component-group', () => 'vt-component-group');
jest.mock('./grid-layout', () => 'vt-grid-layout');
jest.mock('@nrdy-marketing-engine/button', () => ({ Button: 'vt-button' }));

describe('Billboard Component', () => {
  const mockImage = { alt: 'Alt text', url: 'https://www.example.com/v1/path/to/image.jpg' };

  it('should render', async () => {
    const { container } = render(<Billboard button={{ text: 'Click me' }} image={mockImage} />);
    expect(container).toMatchSnapshot();
  });

  it('should render with Component Group and Grid Layout', async () => {
    const { container } = render(<Billboard button={{ text: 'Click me' }} image={mockImage} />);
    expect(container.querySelectorAll('vt-component-group').length).toEqual(1);
    expect(container.querySelectorAll('vt-grid-layout').length).toEqual(1);
  });

  it('should render without an eyebrow', async () => {
    const { container } = render(<Billboard button={{ text: 'Click me' }} image={mockImage} />);
    expect(container.querySelectorAll('.uppercase').length).toEqual(0);
    expect(container.querySelectorAll('.uppercase').length).toEqual(0);
  });

  it('should not render optional fields', async () => {
    const { container } = render(<Billboard button={{ text: 'Click me' }} image={mockImage} />);
    expect(container.querySelectorAll('.uppercase').length).toEqual(0);
  });

  it('should render the button', async () => {
    const { container } = render(<Billboard button={{ text: 'Click me' }} image={mockImage} />);
    expect(container.querySelectorAll('vt-button').length).toEqual(1);
    expect(container.querySelector('vt-button')).toHaveAttribute('text', 'Click me');
  });

  it('should render image', async () => {
    const { container } = render(<Billboard button={{ text: 'Click me' }} image={mockImage} />);
    expect(container.querySelectorAll('vt-image').length).toEqual(1);
    expect(container.querySelector('vt-image')).toHaveAttribute('alt', mockImage.alt);
    expect(container.querySelector('vt-image')).toHaveAttribute('src', mockImage.url);
  });

  it('should render optional eyebrow', async () => {
    const { container } = render(
      <Billboard button={{ text: 'Click me' }} eyebrow="Some eyebrow" image={mockImage} />
    );
    expect(container).toMatchSnapshot();
    expect(container.querySelectorAll('.uppercase').length).toEqual(1);
    expect(container.querySelector('.uppercase').textContent).toEqual('Some eyebrow');
  });

  it('should render optional heading', async () => {
    const { container } = render(
      <Billboard button={{ text: 'Click me' }} heading="Some heading" image={mockImage} />
    );
    expect(container).toMatchSnapshot();
    expect(container.querySelectorAll('.billboard-headline').length).toEqual(1);
    expect(container.querySelector('.billboard-headline').textContent).toEqual('Some heading');
  });

  it('should render optional subheading', async () => {
    const { container } = render(
      <Billboard button={{ text: 'Click me' }} image={mockImage} subheading="Some subheading" />
    );
    expect(container).toMatchSnapshot();
    expect(container.querySelectorAll('.billboard-subhead').length).toEqual(1);
    expect(container.querySelector('.billboard-subhead').textContent).toEqual('Some subheading');
  });
});
