import { act, render } from '@testing-library/react';
import { mockAllIsIntersecting } from 'react-intersection-observer/test-utils';
import LazySection from './lazy-section';

jest.useFakeTimers();
jest.spyOn(global, 'setTimeout');

describe('LazySection with setIsDependencyInView', () => {
  it('calls setIsDependencyInView when in view', async () => {
    const setIsDependencyInViewMock = jest.fn();
    render(
      <LazySection delay={0} setIsDependencyInView={setIsDependencyInViewMock}>
        <div>Content</div>
      </LazySection>
    );

    expect(setIsDependencyInViewMock).not.toHaveBeenCalled();

    mockAllIsIntersecting(true);

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    expect(setIsDependencyInViewMock).toHaveBeenCalledWith(true);
  });

  it('renders children when in view', () => {
    const { getByText } = render(
      <LazySection>
        <div>Lazy Content</div>
      </LazySection>
    );

    mockAllIsIntersecting(true);

    expect(getByText('Lazy Content')).toBeInTheDocument();
  });

  it('does not render when isDependencyInView is false', () => {
    const { queryByText } = render(
      <LazySection isDependencyInView={false}>
        <div>Should not render</div>
      </LazySection>
    );

    expect(queryByText('Should not render')).not.toBeInTheDocument();
  });
});
