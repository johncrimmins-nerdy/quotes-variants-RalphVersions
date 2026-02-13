import { fireEvent, getByTestId, getByText, render } from '@testing-library/react';
import useThemedComponentsState from './use-themed-components-state';

describe('useThemedComponentsState', () => {
  it('maps items to a look-up object of ThemeContexts in state', () => {
    const themes = [
      { backgroundColor: '#fff' },
      { backgroundColor: '#000' },
      { backgroundColor: '#000' },
    ];

    function Test() {
      const contexts = useThemedComponentsState(themes);

      return (
        <>
          <button onClick={() => contexts[1].changeTheme({ backgroundColor: '#f00' })}>
            Change color
          </button>
          <span data-testid="one">{contexts[0].theme.backgroundColor}</span>
          <span data-testid="two">{contexts[1].theme.backgroundColor}</span>
          <span data-testid="three">{contexts[2].theme.backgroundColor}</span>
        </>
      );
    }

    const { container } = render(<Test />);
    expect(getByTestId(container, 'one')).toHaveTextContent('#fff');
    expect(getByTestId(container, 'two')).toHaveTextContent('#000');
    expect(getByTestId(container, 'three')).toHaveTextContent('#000');

    fireEvent.click(getByText(container, 'Change color'));
    expect(getByTestId(container, 'one')).toHaveTextContent('#fff');
    expect(getByTestId(container, 'two')).toHaveTextContent('#f00');
    expect(getByTestId(container, 'three')).toHaveTextContent('#000');
  });
});
