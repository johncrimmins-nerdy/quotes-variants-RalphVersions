import { fireEvent, render } from '@testing-library/react';
import CarouselCard from '.';

describe('CarouselCard', () => {
  it('should render successfully', () => {
    const { container } = render(
      <CarouselCard body="Body" footer="Footer" imageSrc="vt/image.jpg" title="Title" />
    );
    expect(container).toMatchSnapshot();
  });

  it('can be clickable via links in the footer', () => {
    const handler = jest.fn();
    const { container } = render(
      <CarouselCard clickable footer={<a href="#" onClick={handler} />} />
    );
    fireEvent.click(container.children[0]);
    expect(handler).toHaveBeenCalled();
  });

  it('can be a link itself', () => {
    const { container } = render(<CarouselCard clickable href="http://www.example.com" />);
    expect(container.children[0].tagName).toBe('A');
  });
});
