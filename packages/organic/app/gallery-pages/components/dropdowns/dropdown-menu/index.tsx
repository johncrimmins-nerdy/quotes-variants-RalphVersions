'use client';

import type { ForwardedRef, Ref } from 'react';

import { NavItem } from '@blueshift-ui/navigation';
import Menu from '@blueshift-ui/navigation/dist/components/menu';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { ButtonBase, ButtonBaseProps, ButtonBaseTypeMap, ExtendButtonBase } from '@mui/material';
import { forwardRef } from 'react';

// istanbul ignore next
const MenuTrigger = forwardRef(function MenuTrigger<RootComponentType extends React.ElementType>(
  props: ButtonBaseProps<RootComponentType>,
  forwardedRef: ForwardedRef<Element>
) {
  return (
    <ButtonBase
      id="tutor-dropdown__button"
      {...props}
      ref={forwardedRef as Ref<HTMLButtonElement>}
      style={{ paddingRight: '1rem' }}
    >
      {props.children}
      <ArrowDropDownIcon />
    </ButtonBase>
  );
}) as ExtendButtonBase<ButtonBaseTypeMap>;

const DropdownMenu = ({ items, title }: { items: NavItem[] | NavItem[][]; title: string }) => (
  <div id="tutor-dropdown">
    <Menu
      items={items}
      PaperProps={{
        style: {
          maxHeight: '75vh',
        },
      }}
      title={title}
      trigger={MenuTrigger}
      triggerProps={{ children: title }}
    />
  </div>
);

export default DropdownMenu;
