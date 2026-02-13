import classNames from 'classnames';

interface GridArgs {
  children: any;
  className?: string;
}

function GridLayout({ children, className }: GridArgs) {
  const classes = classNames([
    className,
    'grid gap-4 md:gap-6 justify-center', // base grid
    'grid-cols-mobile px-6', // 4-column mobile grid
    'md:grid-cols-md lg:grid-cols-lg', // 8-column tablet grid
    'xl:grid-cols-xl', // 12-column desktop grid
  ]);

  return <div className={classes}>{children}</div>;
}

export default GridLayout;
