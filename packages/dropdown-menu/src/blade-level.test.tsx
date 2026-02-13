import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import BladeLevel from './blade-level';

const item: NavigationSubmenu = {
  text: 'Overview',
  items: [
    {
      text: '1-on-1 Private Tutoring',
      href: '/how-we-help',
    },
    {
      text: 'Online Tutoring',
      href: '/online-tutoring',
    },
    {
      text: 'Instant Tutoring',
      href: '/instant-tutoring',
    },
    {
      text: '1-on-1 Pricing Info',
      href: '/tutoring-prices-rates-cost',
    },
  ],
};
Object.defineProperty(window, 'innerHeight', {
  writable: true,
  configurable: true,
  value: 800,
});
Object.defineProperty(window, 'innerWidth', {
  writable: true,
  configurable: true,
  value: 1000,
});

jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: document.createElement('button') });

Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
  get() {
    return this.parentNode;
  },
});

const items = [item];

describe('BladeLevel Component', () => {
  it('renders', async () => {
    const { container } = render(<BladeLevel className="blade-level" items={items} />);
    expect(container).toMatchSnapshot();
  });

  it('renders when the blade item is clicked', async () => {
    const { container } = render(<BladeLevel className="blade-level" items={items} />);
    fireEvent.click(screen.getByText('Overview'));
    expect(container).toMatchSnapshot();
  });

  it('repositions blade level when off screen', async () => {
    Element.prototype.getBoundingClientRect = jest.fn(() => {
      return {
        width: 40,
        height: 100,
        top: 750,
        left: 980,
        bottom: 850,
        right: 1020,
        x: 980,
        y: 750,
        toJSON: () => {},
      };
    });
    const { container } = render(<BladeLevel className="blade-level" items={items} />);
    fireEvent.click(screen.getByText('Overview'));
    expect(container.innerHTML).toContain(
      'margin-left: -28px; border-width: 1px; border-style: solid; margin-top: -58px;'
    );
    expect(container).toMatchSnapshot();
  });

  it('does not reposition if client bounding rectangle is null', async () => {
    Element.prototype.getBoundingClientRect = jest.fn(() => {
      return null;
    });
    const { container } = render(<BladeLevel className="blade-level" items={items} />);
    fireEvent.click(screen.getByText('Overview'));
    expect(container.innerHTML).not.toContain(
      'margin-left: -28px; border-width: 1px; border-style: solid; margin-top: -58px'
    );
    expect(container).toMatchSnapshot();
  });
});
