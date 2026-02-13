import { fireEvent, getByTestId, getByText, render, renderHook } from '@testing-library/react';
import useStack from './use-stack';

describe('useStack', () => {
  function Component() {
    const { currentTopItem, push, pop, popN, peekBehind } = useStack(['first', 'second']);
    return (
      <>
        <div data-testid="item">{currentTopItem || 'No item'}</div>
        <button onClick={() => push('new')}>Push</button>
        <button onClick={() => pop()}>Pop</button>
        <button data-testid="popN" onClick={() => popN(2)}>
          PopN
        </button>
        <button data-testid="peekBehind" onClick={() => alert(peekBehind())}>
          Peek Behind
        </button>
      </>
    );
  }

  it('tracks a stack of items', async () => {
    const { container } = render(<Component />);
    expect(getByTestId(container, 'item').textContent).toEqual('second');

    fireEvent.click(getByText(container, 'Pop'));
    expect(getByTestId(container, 'item').textContent).toEqual('first');

    fireEvent.click(getByText(container, 'Push'));
    expect(getByTestId(container, 'item').textContent).toEqual('new');
  });

  it('pops multiple items', async () => {
    const { container } = render(<Component />);

    fireEvent.click(getByTestId(container, 'popN'));
    expect(getByTestId(container, 'item').textContent).toEqual('No item');
  });

  it('peeks the second-to-last item', async () => {
    const { result } = renderHook(() => useStack(['first', 'second']));
    const { peekBehind } = result.current;

    const previousItem = peekBehind();
    expect(previousItem).toBe('first');
  });

  it('throws an error when trying to popN with a negative number', () => {
    const { result } = renderHook(() => useStack(['first', 'second']));
    const { popN } = result.current;

    try {
      popN(-1);
    } catch (error) {
      expect(error.message).toBe('Number of items to pop must be at least 1');
    }
  });

  it('throws an error when trying to pop more items than exist in the stack', () => {
    const { result } = renderHook(() => useStack(['first', 'second']));
    const { popN } = result.current;

    try {
      popN(6);
    } catch (error) {
      expect(error.message).toBe('Cannot pop more items than the current stack size');
    }
  });
});
