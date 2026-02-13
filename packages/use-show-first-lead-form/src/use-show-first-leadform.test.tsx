import { act, render, renderHook, waitFor } from '@testing-library/react';
import { useState } from 'react';
import useShowFirstLeadForm from './use-show-first-lead-form';

const TestComponent = ({ containerKey = 0 }) => {
  const [clicked, setClicked] = useState(false);

  return (
    <div data-container-key={containerKey} id="something">
      {clicked ? (
        'Clicked'
      ) : (
        <button data-trigger="get-started" onClick={() => setClicked(true)}>
          Something else
        </button>
      )}
    </div>
  );
};

describe('useShowFirstLeadform', () => {
  it('clicks the first get started button in a container with div[data-container-key][id]', async () => {
    const { result } = renderHook(() => useShowFirstLeadForm());
    const { getByText } = render(<TestComponent containerKey={1} />);

    expect(getByText('Something else')).toBeInTheDocument();

    act(() => result.current.showFirstLeadForm());

    waitFor(() => {
      expect(getByText('Something else')).not.toBeInTheDocument();
      expect(getByText('Clicked')).toBeInTheDocument();
    });
  });

  it('ignores get started button that are NOT within div[data-container-key][id]', () => {
    const { result } = renderHook(() => useShowFirstLeadForm());
    const { getByText } = render(<TestComponent containerKey={null} />);

    expect(getByText('Something else')).toBeInTheDocument();

    act(() => result.current.showFirstLeadForm());

    waitFor(() => {
      expect(getByText('Something else')).toBeInTheDocument();
      expect(getByText('Clicked')).not.toBeInTheDocument();
    });
  });
});
