import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import Blade from './blade';

describe('Blade Component', () => {
  it('should render', async () => {
    const { container } = render(<Blade className="blade">Overview</Blade>);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render when class name is not passed as prop', async () => {
    const { container } = render(<Blade className={undefined}>Overview</Blade>);
    expect(container.firstChild).toMatchSnapshot();
  });
});
