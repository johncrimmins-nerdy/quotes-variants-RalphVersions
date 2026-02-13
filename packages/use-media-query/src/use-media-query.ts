import { useCallback, useEffect, useState } from 'react';

const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

export default function useMediaQuery(
  /** The minimum width to return true when the client reaches it */
  minWidth: string = screens.xl,
  /** What value to use on the server-side (as it doesn't understand media query) */
  ssrDefault: boolean = false
): [boolean] {
  const [targetReached, setTargetReached] = useState(ssrDefault);

  const updateTarget = useCallback((e) => {
    if (e.matches) {
      setTargetReached(true);
    } else {
      setTargetReached(false);
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${minWidth})`);
    media.addEventListener('change', updateTarget, { passive: true });

    // Check on mount (callback is not called until a change occurs)
    if (media.matches !== targetReached) {
      setTargetReached(!targetReached);
    }

    return () => media.removeEventListener('change', updateTarget);
  }, [minWidth, targetReached, updateTarget]);

  return [targetReached];
}
