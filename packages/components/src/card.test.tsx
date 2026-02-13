import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import Card from './card';
jest.mock('next/image', () => 'vt-image');

describe('Card Component', () => {
  it('should render image', async () => {
    const url = 'https://www.example.com/v1/path/to/image.jpg';
    const { container } = render(
      <Card details="" eyebrow="" headline="" imgSrc={url} linkHref="" linkText="" />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('vt-image').length).toEqual(1);
    expect(container.querySelector('vt-image')).toHaveAttribute('alt', 'blog');
    expect(container.querySelector('vt-image')).toHaveAttribute('src', url);
  });

  it('should render details when imgsrc when undefined', async () => {
    const { container } = render(
      <Card
        details="Some details"
        eyebrow=""
        headline=""
        imgSrc={undefined}
        linkHref=""
        linkText=""
      />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render eyebrow', async () => {
    const { container } = render(
      <Card details="" eyebrow="Some eyebrow" headline="" imgSrc="/" linkHref="" linkText="" />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('.uppercase').length).toEqual(1);
    expect(container.querySelector('.uppercase').textContent).toEqual('Some eyebrow');
  });

  it('should render header', async () => {
    const { container } = render(
      <Card details="" eyebrow="" headline="Some headline" imgSrc="/" linkHref="" linkText="" />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('h3').length).toEqual(1);
    expect(container.querySelector('h3').textContent).toEqual('Some headline');
  });

  it('should render details', async () => {
    const { container } = render(
      <Card details="Some details" eyebrow="" headline="" imgSrc="/" linkHref="" linkText="" />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('p').length).toEqual(1);
    expect(container.querySelector('p').textContent).toEqual('Some details');
  });

  it('should render an svg with link text', async () => {
    const { container } = render(
      <Card
        details="Some details"
        eyebrow=""
        headline=""
        imgSrc="/"
        linkHref="https://www.example.com/"
        linkText="Some linkText"
      />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('a svg').length).toEqual(1);
    expect(container.querySelector('a').textContent).toEqual('Some linkText');
    expect(container.querySelector('a').href).toEqual('https://www.example.com/');
  });
});
