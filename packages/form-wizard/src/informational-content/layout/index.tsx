import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

function Layout({ children, className }: LayoutProps) {
  return <div className={className}>{children}</div>;
}

export default Layout;
