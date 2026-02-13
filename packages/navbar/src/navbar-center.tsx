import { Dispatch, SetStateAction } from 'react';
import Navigation from './navigation';

export default function NavbarCenter({
  currentBlade,
  menu,
  toggleBlade,
  setBlade,
}: {
  currentBlade: string;
  menu: NavigationMenu;
  setBlade: Dispatch<SetStateAction<string>>;
  toggleBlade: (value: any, event: any) => void;
}) {
  return (
    <div>
      <Navigation
        className="hidden xl:flex"
        currentBlade={currentBlade}
        menu={menu}
        setBlade={setBlade}
        toggleBlade={toggleBlade}
      />
    </div>
  );
}
