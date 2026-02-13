import * as styles from './component-group.css';

import clsx from 'clsx';

export interface ComponentGroupProps {
  children?: React.ReactNode;
  className?: string;
}

export default function ComponentGroup({ className, children }: ComponentGroupProps) {
  const classes = clsx(styles.componentGroup, className);

  return <div className={classes}>{children}</div>;
}
