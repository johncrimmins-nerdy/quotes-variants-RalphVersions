import { findByText, fireEvent, getByText, render, waitFor } from '@testing-library/react';
import useLoadingState from './use-loading-state';

describe('useLoadingState', () => {
  function Component() {
    const [loading, withLoadingState] = useLoadingState();

    async function handleClick() {
      withLoadingState(async () => {
        // stay "loading" for 100ms
        return new Promise((resolve) => {
          setTimeout(resolve, 100);
        });
      });
    }

    return (
      <>
        <div>loading: {JSON.stringify(loading)}</div>
        <button onClick={handleClick}>Load</button>
      </>
    );
  }

  it('manages loading state efficiently', async () => {
    const { container } = render(<Component />);
    expect(await findByText(container, 'loading: false')).toBeTruthy();

    fireEvent.click(getByText(container, 'Load'));
    expect(await findByText(container, 'loading: true')).toBeTruthy();

    await waitFor(() => expect(() => getByText(container, 'loading: false')).not.toThrow());
  });
});
