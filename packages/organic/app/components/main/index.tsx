interface MainProps {
  children: React.ReactNode;
  className?: string;
}

export default function Main({ className = 'flex flex-col flex-1', children }: MainProps) {
  return <main className={className}>{children}</main>;
}
