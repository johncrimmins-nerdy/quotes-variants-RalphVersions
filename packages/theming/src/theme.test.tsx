import { fireEvent, getByText, render } from '@testing-library/react';
import Theme from './theme';
import useThemeContext from './use-theme-context';

describe('Theme', () => {
  it('themes children', () => {
    function Child() {
      const themeContext = useThemeContext();
      return <span>{themeContext.theme.backgroundColor}</span>;
    }

    const { container } = render(
      <Theme theme={{ backgroundColor: 'red' }}>
        <Child />
      </Theme>
    );

    expect(container).toHaveTextContent('red');
  });

  it('listens to events from children', () => {
    function Child() {
      const themeContext = useThemeContext();
      return (
        <>
          <span>{themeContext.theme.backgroundColor}</span>
          <button onClick={() => themeContext.changeTheme({ backgroundColor: 'blue' })}>
            Click me
          </button>
        </>
      );
    }

    const { container } = render(
      <Theme theme={{ backgroundColor: 'red' }}>
        <Child />
      </Theme>
    );

    expect(container).toHaveTextContent('red');
    fireEvent.click(getByText(container, 'Click me'));
    expect(container).toHaveTextContent('blue');
  });

  it('listens to props changes', () => {
    function Child() {
      const themeContext = useThemeContext();
      return <span>{themeContext.theme.backgroundColor}</span>;
    }

    const { container, rerender } = render(
      <Theme theme={{ backgroundColor: 'red' }}>
        <Child />
      </Theme>
    );

    expect(container).toHaveTextContent('red');

    rerender(
      <Theme theme={{ backgroundColor: 'purple' }}>
        <Child />
      </Theme>
    );

    expect(container).toHaveTextContent('purple');
  });
});
