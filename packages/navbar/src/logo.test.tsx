import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import Logo from './logo';

describe('Logo Component', () => {
  it('should render respective components', async () => {
    const { container } = render(<Logo className="logo-classname" />);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('a').length).toEqual(1);
  });

  it('should render with svgClassName', async () => {
    const { container } = render(<Logo className="logo-classname" svgClassName="svg-classname" />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
