import { Blade, BladeLevel } from '@nrdy-marketing-engine/dropdown-menu';
import clsx from 'clsx';

import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import useOnClickOutside from 'use-onclickoutside';

interface NavigationProps {
  className?: string;
  currentBlade?: string;
  menu: NavigationMenu;
  setBlade?: Dispatch<SetStateAction<string>>;
  toggleBlade: (key, event) => void;
}

interface NavigationListItemProps extends Omit<NavigationProps, 'menu'> {
  bladeClassName?: string;
  item: NavigationRoot;
  tag?: keyof JSX.IntrinsicElements;
}

const LINK_CLASSES =
  'text-sm whitespace-nowrap hover:text-link dark:hover:text-white dark:hover:underline dark:text-base';

export function NavigationRootItem({
  item,
  toggleBlade,
  setBlade,
  currentBlade,
  className,
  bladeClassName,
  tag: Tag = 'li',
}: NavigationListItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const linkClassName = clsx(LINK_CLASSES, isOpen && 'text-link dark:text-white');
  const spanClassName = clsx(item.items && 'block dropdown-arrow', isOpen && 'dropup-arrow');
  const onClick = item.items ? toggleBlade.bind(this, item.text) : undefined;

  const handleMouseEnter = () => {
    if (!setBlade) return;

    if (item.items?.length > 0) {
      setBlade(item.text);
      setIsOpen(true);
    } else {
      setBlade('');
    }
  };
  const areaRef = useRef(null);

  useOnClickOutside(areaRef, () => setIsOpen(false));

  useEffect(() => {
    if (currentBlade === item.text) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, [currentBlade, item.text]);

  return (
    <Tag className={clsx(item.items && 'relative', className) || null}>
      <div ref={areaRef}>
        <a
          className={linkClassName}
          href={item.href || '#'}
          onClick={onClick}
          onMouseEnter={handleMouseEnter}
        >
          {spanClassName ? <span className={spanClassName}>{item.text}</span> : item.text}
        </a>
        {item.items && (
          <Blade className={clsx(bladeClassName)} rollup visible={isOpen}>
            <BladeLevel isOpen={isOpen} items={item.items} level={-1} />
          </Blade>
        )}
      </div>
    </Tag>
  );
}

export default function Navigation({
  currentBlade,
  toggleBlade,
  className,
  menu,
  setBlade,
}: NavigationProps) {
  const { navigation } = menu;

  return (
    <ul className={clsx('items-center space-x-4 2xl:space-x-6', className)}>
      {Object.entries(navigation)
        .filter((item) => item[0] !== 'logo_member')
        .map(([key, item]) => (
          <NavigationRootItem
            currentBlade={currentBlade}
            item={item}
            key={key}
            setBlade={setBlade}
            toggleBlade={toggleBlade}
          />
        ))}
    </ul>
  );
}
