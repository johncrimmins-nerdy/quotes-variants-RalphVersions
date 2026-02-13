import { render } from '@testing-library/react';
import Theme from './theme';
import useUnderlay from './use-underlay';

function Child() {
  const underlay = useUnderlay();

  return <div data-testid="underlay">{underlay}</div>;
}

describe('useThemedComponentsState', () => {
  it('maps items to a look-up object of ThemeContexts in state', () => {
    const { getByTestId } = render(
      <Theme theme={{ backgroundColor: '#fefefe' }}>
        <Child />
      </Theme>
    );

    expect(getByTestId('underlay').textContent).toEqual('light');
  });

  it('maps items to a look-up object of ThemeContexts in state', () => {
    function Child() {
      const underlay = useUnderlay();

      return <div data-testid="underlay">{underlay}</div>;
    }

    const { getByTestId } = render(
      <Theme theme={{ backgroundColor: '#020202' }}>
        <Child />
      </Theme>
    );

    expect(getByTestId('underlay').textContent).toEqual('dark');
  });
});
