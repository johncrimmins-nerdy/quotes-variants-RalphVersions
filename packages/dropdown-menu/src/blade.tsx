// disable auto-story

import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface BladeProps {
  children: ReactNode;
  className?: string;
  rollup?: boolean;
  visible?: boolean;
}

/**
 * Represents a dropdown blade with a white background and drop shadow.
 */
function Blade({ children, visible, className, rollup, ...rest }: BladeProps) {
  const classes = twMerge(
    'absolute top-full mt-2 items-baseline transition-all z-10 scale-y-100 scale-x-100 origin-top visible opacity-100',
    !visible && 'invisible opacity-0',
    !visible && rollup && 'invisible scale-y-50',
    className
  );

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

export default Blade;
