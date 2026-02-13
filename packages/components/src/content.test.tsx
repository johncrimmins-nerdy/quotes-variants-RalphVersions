import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Content from './content';

jest.mock('./heading', () => 'vt-heading');

describe('Content Component', () => {
  it('should return null when both header and children are not present', async () => {
    const { container } = render(<Content />);
    expect(container.children.length).toEqual(0);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render with heading', async () => {
    let { container } = render(<Content heading="mock heading" headingLevel={2} />);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('vt-heading').length).toEqual(1);

    container = render(<Content>## mock heading</Content>).container;
    expect(container.querySelectorAll('vt-heading').length).toEqual(1);
  });

  it('should render with children as String', async () => {
    const { container } = render(<Content>mock string</Content>);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.children.length).toEqual(1);
    expect(screen.getByText('mock string')).toBeVisible();
  });

  it('should render with children as element', async () => {
    const { container } = render(
      <Content>
        <div className="mock child class">mock child</div>
      </Content>
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.children[0].children.length).toEqual(1);
    expect(container.children[0].children[0].className).toEqual('mock child class');
    expect(screen.getByText('mock child')).toBeVisible();
  });

  it('should render with both header & children', async () => {
    const { container } = render(<Content heading="mock heading">mock child</Content>);
    expect(container.firstChild).toMatchSnapshot();
    expect(screen.getByText('mock heading')).toBeVisible();
    expect(screen.getByText('mock child')).toBeVisible();
  });

  it('renders list items', async () => {
    const content = `* Unordered\n* Unordered\n1. Ordered\n2. Ordered`;
    const { container } = render(<Content>{content}</Content>);
    expect(container.querySelectorAll('ol li').length).toEqual(2);
  });
});
