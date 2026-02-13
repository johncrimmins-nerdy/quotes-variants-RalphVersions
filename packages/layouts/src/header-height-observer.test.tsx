import { render } from '@testing-library/react';
import HeaderHeightObserver from './header-height-observer';

describe('useNavbarHeightObserver', () => {
  it('checks for resizing of the navbar and update a CSS var on the page', () => {
    Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
      configurable: true,
      value: 200,
    });

    render(
      <>
        <HeaderHeightObserver />
        <header style={{ height: '200px' }} />
      </>
    );

    expect(document.body).toHaveStyle('--header-height: 200px');
  });
});
