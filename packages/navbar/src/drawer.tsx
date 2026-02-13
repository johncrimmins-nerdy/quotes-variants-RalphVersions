import {
  isNavigationDivider,
  isNavigationLink,
  isNavigationSubmenu,
} from '@nrdy-marketing-engine/dropdown-menu/src/is-navigation-item';
import { MouseEvent, useCallback, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useUserContext } from '../../server/src/user/context';
import CloseButton from './close-button';
import Logo from './logo';

interface DrawerListProps {
  backTitle?: string;
  className?: string;
  hidden?: boolean;
  items: NavigationItem[] | { [key: string]: NavigationItem };
  onMove: Function;
}

interface DrawerEntryProps {
  auth: boolean;
  item: NavigationItem;
  onClick: (event: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>, key: string) => void;
  slug: string;
}

function DrawerEntry({ auth, onClick, item, slug }: DrawerEntryProps) {
  if (!item) return;

  if (slug === 'logo') {
    return <Logo className="float-left p-4" svgClassName="h-6 w-[144px] h-[24px]" />;
  } else if (isNavigationDivider(item)) {
    return <div className="border-b-[1px] my-2" />;
  } else if (isNavigationSubmenu(item)) {
    return (
      <button
        className="p-4 cursor-pointer text-left block right-arrow"
        dangerouslySetInnerHTML={{ __html: item.text }}
        onClick={(event) => onClick(event, slug)}
      />
    );
  } else if (isNavigationLink(item)) {
    return <a className="p-4" dangerouslySetInnerHTML={{ __html: item.text }} href={item.href} />;
  }
}

function DrawerList({ items, onMove, backTitle, className, hidden }: DrawerListProps) {
  const [openItem, setOpenSubItem] = useState();

  const handleClick = useCallback(
    (event, key) => {
      event.preventDefault();
      setOpenSubItem(key);
      onMove(1);
    },
    [onMove]
  );

  const handleChildMove = useCallback(
    (step) => {
      onMove(step + 1);
    },
    [onMove]
  );

  const handleClickBack = useCallback(
    (event) => {
      event.preventDefault();
      onMove(-1);
    },
    [onMove]
  );

  const entries: [string, NavigationItem][] = Array.isArray(items)
    ? items.map((item, index) => [index.toString(), item])
    : Object.entries(items);

  const { clientID } = useUserContext();
  const auth = !!clientID;

  return (
    <>
      <div
        className={`flex flex-col p-2 w-full flex-shrink-0 overflow-y-auto ${className || ''} ${
          hidden ? 'hidden' : ''
        }`}
      >
        {backTitle && (
          <button aria-label="Back" className="p-4 text-center" onClick={handleClickBack}>
            <span className="block left-arrow" dangerouslySetInnerHTML={{ __html: backTitle }} />
          </button>
        )}
        {entries.map(([key, item]) => (
          <DrawerEntry auth={auth} item={item} key={key} onClick={handleClick} slug={key} />
        ))}
      </div>
      {entries
        .map(
          ([key, item]) =>
            isNavigationSubmenu(item) && (
              <DrawerList
                backTitle={item.text}
                hidden={hidden || key !== openItem}
                items={item.items}
                key={key}
                onMove={handleChildMove}
              />
            )
        )
        .filter((item) => item)}
    </>
  );
}

interface DrawerProps {
  isOpen: boolean;
  menu: NavigationMenu;
  onCloseDrawer: () => void;
}

function InnerDrawer({ isOpen, onCloseDrawer, menu }: DrawerProps) {
  const [drawerStep, setDrawerStep] = useState(0);

  const handleMove = useCallback((step) => {
    setDrawerStep(step);
  }, []);

  const handleClickClose = useCallback(() => {
    setDrawerStep(0);
    onCloseDrawer();
  }, [onCloseDrawer]);

  const drawersListItems = useMemo(() => {
    // strip cart and search from right menu for type consistency
    const { logo, navigation, become_a_tutor } = menu;
    const { cart: _cart, search: _search, ...right } = menu.right;

    const items: { [key: string]: NavigationItem } = {
      logo,
      ...navigation,
      ...(become_a_tutor ? { div__1: become_a_tutor } : {}),
      div__2: { divider: true },
      ...right,
    };

    return items;
  }, [menu]);

  return (
    <div
      className={`z-50 fixed top-0 left-0 w-full h-full h-[stretch] bg-[rgba(255,255,255,0.75)] flex flex-row-reverse transition-transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <CloseButton className="bg-white shadow-lg px-5 py-8 self-start" onClick={handleClickClose} />
      <div className="bg-white shadow-lg flex-1 flex overflow-hidden">
        <div
          className="flex w-full transition-transform"
          style={{ transform: `translateX(${-100 * drawerStep}%)` }}
        >
          <DrawerList items={drawersListItems} onMove={handleMove} />
        </div>
      </div>
    </div>
  );
}

function Drawer(props: DrawerProps) {
  const portal = document.getElementById('drawer');
  return portal ? createPortal(<InnerDrawer {...props} />, portal) : <InnerDrawer {...props} />;
}

export default Drawer;
