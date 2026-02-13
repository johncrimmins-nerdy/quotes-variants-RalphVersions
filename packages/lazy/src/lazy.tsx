import { ReactElement, useCallback, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

type On = 'hover' | 'visible' | 'always';

/**
 * Makes a component lazy-loadable. The component will be server-side rendered as usual,
 * but will not be hydrated until it is visible or hovered. This cuts down on the
 * amount of JavaScript that needs to be downloaded and parsed on initial page load,
 * improving performance.
 */
function Lazy({ children, on = 'visible' }: { children: ReactElement; on?: On }) {
  const hydrated = useRef(on === 'always');

  const hydrate = useCallback((el: Element) => {
    if (!hydrated.current) {
      hydrated.current = true;
      hydrate(el);
    }
  }, []);

  const { ref } = useInView({
    rootMargin: '100px',
    onChange: (inView, entry) =>
      !hydrated.current && inView && on === 'visible' && hydrate(entry.target),
  });

  // This is the actual rendering of the component, which happens on the server-side
  // and if we have set `hydrated` to true.
  if (typeof window === 'undefined' || hydrated.current) return <div>{children}</div>;

  // The magic is in `dangerouslySetInnerHTML` which makes React's hydration quit early.
  return (
    <div
      dangerouslySetInnerHTML={{ __html: '' }}
      onMouseEnter={on === 'hover' ? (ev) => hydrate(ev.currentTarget) : null}
      ref={ref}
      suppressHydrationWarning
    />
  );
}

export default Lazy;
