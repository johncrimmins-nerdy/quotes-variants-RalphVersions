import clsx from 'clsx';
import Logo from './logo';

export default function LeftItem({
  menu,
  onClickHamburger,
  onTouchingHamburger,
}: {
  menu: NavigationMenu;
  onClickHamburger: () => void;
  onTouchingHamburger: () => void;
}) {
  const { navigation } = menu;
  const showLeftMenu = Object.entries(navigation)?.length > 0;

  return (
    <div className={clsx('flex items-center', !showLeftMenu && 'p-[15px] xl:p-0')}>
      {showLeftMenu && (
        <button
          aria-label="Open menu"
          className="block p-2 float-left xl:hidden bg-transparent border-none"
          onClick={onClickHamburger}
          onMouseDown={onTouchingHamburger}
          onTouchStart={onTouchingHamburger}
        >
          <span className="block border-[1px] border-current w-5 border-solid" />
          <span className="block border-[1px] border-current w-5 border-solid mt-1" />
          <span className="block border-[1px] border-current w-5 border-solid mt-1" />
        </button>
      )}
      <Logo
        className="absolute left-1/2 -translate-x-1/2 xl:static xl:translate-x-0 dark:static dark:translate-x-0 dark:ml-4 xl:dark:ml-0"
        svgClassName="w-[144px] h-[24px] xl:w-[192px] xl:h-[32px]"
      />
    </div>
  );
}
