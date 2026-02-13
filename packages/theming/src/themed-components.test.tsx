import '@testing-library/jest-dom';
import { findByText, fireEvent, getByTestId, queryByText, render } from '@testing-library/react';
import { useContext, useState } from 'react';
import { ThemeProps } from '../@types/theme-props';
import ThemeContext from './theme-context';
import ThemedComponents from './themed-components';

describe('ThemedComponents', () => {
  it('allows children to know their previous sibling theme and react accordingly', async () => {
    function ThemeChild({}: { theme: ThemeProps }) {
      const themeContext = useContext(ThemeContext);

      return (
        <div>
          {<span>Theme: {JSON.stringify(themeContext.theme.theme)}</span>}
          {themeContext.theme.sameBackgroundAsPrevious && <span>Same as previous</span>}
        </div>
      );
    }

    const { container } = render(
      <ThemedComponents>
        <ThemeChild theme={{ backgroundColor: '#fff' }} />
        <ThemeChild theme={{ backgroundColor: 'white' }} />
        <ThemeChild theme={{ backgroundColor: '#E5E5E5' }} />
      </ThemedComponents>
    );

    expect(container.children[0]).toHaveTextContent('Theme: {"backgroundColor":"#fff"}');
    expect(container.children[0]).not.toHaveTextContent('Same as previous');

    // second item has different background so full padding
    expect(container.children[1]).toHaveTextContent('Theme: {"backgroundColor":"white"}');
    expect(container.children[1]).toHaveTextContent('Same as previous');

    // third item has same background so reduced top padding
    expect(container.children[2]).toHaveTextContent('Theme: {"backgroundColor":"#E5E5E5"}');
    expect(container.children[2]).not.toHaveTextContent('Same as previous');
  });

  it('allows children to override their own theme', async () => {
    function ThemeChild() {
      const themeContext = useContext(ThemeContext);

      return (
        <div>
          <span>Theme: {JSON.stringify(themeContext.theme.theme)}</span>
          <button onClick={() => themeContext.changeTheme({ backgroundColor: 'red' })}>
            Override
          </button>
          <button onClick={() => themeContext.changeTheme(null)}>Revert</button>
        </div>
      );
    }

    const { container } = render(
      <ThemedComponents>
        <ThemeChild />
      </ThemedComponents>
    );

    expect(queryByText(container, 'backgroundColor')).not.toBeInTheDocument();

    fireEvent.click(queryByText(container, 'Override'));
    expect(await findByText(container, 'Theme: {"backgroundColor":"red"}')).toBeInTheDocument();

    fireEvent.click(queryByText(container, 'Revert'));
    expect(queryByText(container, 'backgroundColor')).not.toBeInTheDocument();
  });

  it('can change theme at run-time via parent or child', async () => {
    function ThemeChild({}: { theme: ThemeProps }) {
      const themeContext = useContext(ThemeContext);

      return (
        <>
          <button onClick={() => themeContext.changeTheme({ backgroundColor: 'green' })}>
            Override
          </button>
          <div data-testid="color">{themeContext.theme.backgroundColor}</div>
        </>
      );
    }

    function ThemeContainer() {
      const [theme, setTheme] = useState({ backgroundColor: 'blue' });

      return (
        <>
          <button onClick={() => setTheme({ backgroundColor: 'red' })}>Change theme</button>
          <ThemedComponents>
            <ThemeChild theme={theme} />
          </ThemedComponents>
        </>
      );
    }

    const { container } = render(<ThemeContainer />);

    expect(getByTestId(container, 'color')).toHaveTextContent('blue');
    fireEvent.click(queryByText(container, 'Change theme'));
    expect(getByTestId(container, 'color')).toHaveTextContent('red');
    fireEvent.click(queryByText(container, 'Override'));
    expect(getByTestId(container, 'color')).toHaveTextContent('green');
  });
});
