import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { BladeDivider, BladeLink, BladeSubmenu } from './blade-items';

jest.mock('@nrdy-marketing-engine/dropdown-menu/src/use-blade-level-positioning', () => jest.fn());

describe('BladeItem Component', () => {
  const onOpen = jest.fn();

  it('should render divider', () => {
    const { container } = render(<BladeDivider onOpen={onOpen} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render open submenu', () => {
    const { container } = render(<BladeSubmenu isOpen items={[]} onOpen={onOpen} text="Hello" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render closed submenu', () => {
    const { container } = render(<BladeSubmenu items={[]} onOpen={onOpen} text="Hello" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render link item', () => {
    const { container } = render(<BladeLink href="/" onOpen={onOpen} text="Hello" />);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('a').length).toEqual(1);
  });
});
