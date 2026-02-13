// disable auto-story

import classNames from 'classnames';
import { createRef } from 'react';
import { twMerge } from 'tailwind-merge';
import BladeLevel from './blade-level';

interface BladeLinkProps extends NavigationLink {
  onOpen: () => void;
}

export function BladeLink({ onOpen, text, href }: BladeLinkProps) {
  return (
    <li onMouseEnter={onOpen}>
      <a className="blade-item" dangerouslySetInnerHTML={{ __html: text }} href={href} />
    </li>
  );
}

interface BladeSubmenuProps extends NavigationSubmenu {
  isOpen?: boolean;
  level?: number;
  onOpen: () => void;
}

export function BladeSubmenu({ items, onOpen, isOpen, level = 0, text }: BladeSubmenuProps) {
  const classes = classNames('py-2 text-sm cursor-pointer hover:text-link text-left', {
    'text-link': isOpen,
  });
  const itemRef = createRef<HTMLButtonElement>();
  const zIndex = level * 10;

  return (
    <li>
      <button
        className={twMerge('block w-full right-arrow', classes)}
        dangerouslySetInnerHTML={{ __html: text }}
        onClick={onOpen}
        onMouseEnter={onOpen}
        ref={itemRef}
      />
      <div
        className={twMerge(
          `absolute left-full transition-all scale-y-100 opacity-100 origin-top`,
          !isOpen && 'hidden opacity-0'
        )}
        style={{ zIndex }}
      >
        <BladeLevel isOpen={isOpen} items={items} level={level} />
      </div>
    </li>
  );
}

interface BladeDividerProps {
  onOpen: () => void;
}

export function BladeDivider({ onOpen }: BladeDividerProps) {
  return <li className="border-t-[1px] my-2" onMouseEnter={onOpen} />;
}
