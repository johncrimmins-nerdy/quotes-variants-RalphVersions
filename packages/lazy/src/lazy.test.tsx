import { fireEvent, render } from '@testing-library/react';
import { createRef } from 'react';
import { act } from 'react-dom/test-utils';
import { useInView } from 'react-intersection-observer';
import Lazy from './lazy';

jest.mock('react-intersection-observer', () => ({
  useInView: jest.fn(() => ({ ref: () => createRef() })),
}));

describe('Lazy', () => {
  describe('on client side', () => {
    it('does not render the children by default', () => {
      const { container } = render(
        <Lazy>
          <div>Lazy</div>
        </Lazy>
      );

      expect(container).not.toHaveTextContent('Lazy');
    });

    it('can render the children when hovered', async () => {
      const { container, rerender } = render(
        <Lazy on="hover">
          <div>Lazy</div>
        </Lazy>
      );

      fireEvent.mouseEnter(container.firstChild);

      rerender(
        <Lazy on="hover">
          <div>Lazy</div>
        </Lazy>
      );

      expect(container).toHaveTextContent('Lazy');
    });

    it('can render the children when visible', async () => {
      (useInView as jest.MockedFunction<typeof useInView>).mockImplementationOnce(
        ({ onChange }) => {
          onChange(true, { target: null } as any);
          return { ref: () => createRef() } as any;
        }
      );

      const { container } = await act(() =>
        render(
          <Lazy on="visible">
            <div>Lazy</div>
          </Lazy>
        )
      );

      expect(container).toHaveTextContent('Lazy');
    });
  });
});
