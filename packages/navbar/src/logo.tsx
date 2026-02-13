import clsx from 'clsx';
import SvgLogo from './logo.svg?svgr';

function Logo({ className = '', svgClassName = 'w-full max-w-[192px]' }) {
  return (
    <a aria-label="Varsity Tutors Logo" className={className} href="/">
      <SvgLogo
        className={clsx(
          svgClassName,
          !svgClassName.includes('w-') && 'w-[192px] h-[32px]',
          '[&_*]:dark:fill-current'
        )}
      />
    </a>
  );
}

export default Logo;
