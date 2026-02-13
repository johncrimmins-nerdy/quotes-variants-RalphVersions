// disable auto-story

import { useEffect, useRef, useState } from 'react';
import useOnClickOutside from 'use-onclickoutside';
import { BladeDivider, BladeLink, BladeSubmenu } from './blade-items';
import { isNavigationDivider, isNavigationLink, isNavigationSubmenu } from './is-navigation-item';
import useBladeLevelPositioning from './use-blade-level-positioning';

interface BladeLevelProps extends Omit<NavigationSubmenu, 'text'> {
  className?: string;
  isOpen?: boolean;
  level?: number; // 0 indexed
  style?: React.CSSProperties;
}

interface BladeItemProps {
  index: number;
  item: NavigationItem;
  level: number;
  onOpen: (index: number) => void;
  openBladeIndex: number;
}

function BladeItem({ index, item, level, onOpen, openBladeIndex }: BladeItemProps) {
  const handleOpen = () => onOpen(index);

  if (isNavigationDivider(item)) return <BladeDivider onOpen={handleOpen} />;
  if (isNavigationLink(item)) return <BladeLink onOpen={handleOpen} {...item} />;
  if (isNavigationSubmenu(item))
    return (
      <BladeSubmenu
        isOpen={openBladeIndex === index}
        key={index}
        level={level + 1}
        onOpen={handleOpen}
        {...item}
      />
    );
}

/**
 * Represents one column of a subnav within a dropdown blade.
 * For example "Overview, Academic, Test Prep" within Tutoring, and then "1-on-1 Private Tutoring, Online Tutoring".
 * It handles rendering selected subnav in a flat structure. For this the Blade should have flex styling.
 */
function BladeLevel({ items, level = 0, style = {}, isOpen = false }: BladeLevelProps) {
  const [openBladeIndex, setOpenBladeIndex] = useState<number>(-1);
  const areaRef = useRef<HTMLUListElement | null>(null);
  useBladeLevelPositioning(isOpen, areaRef, level);
  useOnClickOutside(areaRef, () => setOpenBladeIndex(-1));

  useEffect(() => {
    if (!isOpen) setOpenBladeIndex(-1);
  }, [isOpen]);

  if (!items) return null;

  const multiColumnClasses =
    level > 0 && items.length > 11 ? 'grid grid-cols-2 min-w-[380px]' : 'min-w-[190px]';

  return (
    <ul
      className={`flex flex-col mr-1 py-2 px-3 bg-white text-black shadow-md absolute ${multiColumnClasses}`}
      ref={areaRef}
      style={style}
    >
      {items.map((item, index) => (
        <BladeItem
          index={index}
          item={item}
          key={index}
          level={level + 1}
          onOpen={setOpenBladeIndex}
          openBladeIndex={openBladeIndex}
        />
      ))}
    </ul>
  );
}

export default BladeLevel;
