import clsx from 'clsx';
import dynamic from 'next/dynamic';
import { LayoutProps } from '../@types/schema';
import Layout from './layout';

const SimpleFooter = dynamic(() => import('@nrdy-marketing-engine/footer/src/simple-footer'));

const SimpleLayout = ({ theme, mainClassName, children, ...props }: LayoutProps) => {
  const mainClasses = clsx('flex-1', mainClassName);

  return (
    <Layout renderFooter={SimpleFooter} theme={theme} {...props}>
      <main className={mainClasses}>{children}</main>
    </Layout>
  );
};

export default SimpleLayout;
