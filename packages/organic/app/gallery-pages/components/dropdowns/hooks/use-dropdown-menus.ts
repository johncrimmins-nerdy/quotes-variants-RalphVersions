import type { NavAction, NavItem, NavSubheader } from '@blueshift-ui/navigation';

import { useMemo } from 'react';
import EN_CA_SUBJECT_GROUPS from '../data/en-ca-subject-groups';
import EN_GB_SUBJECT_GROUPS from '../data/en-gb-subject-groups';
import { EN_SUBJECT_GROUPS } from '../data/en-subject-groups';

import { extractPathProps } from '@nrdy-marketing-engine/routing/src/extract-path-props';
import { usePathname } from 'next/navigation';

import {
  EN_CA_DROPDOWN_LOCATIONS,
  EN_DROPDOWN_LOCATIONS,
  EN_GB_DROPDOWN_LOCATIONS,
} from '../data/locations';

const GROUP_SIZE = 16;

const groupBySize = function (arr: NavItem[][]): NavItem[][] {
  return arr.reduce<NavItem[][]>((memo, items) => {
    if (memo.length === 0 || memo[memo.length - 1].length + items.length >= GROUP_SIZE) {
      memo.push([]);
    }
    memo[memo.length - 1].push(...items);
    return memo;
  }, []);
};

export type DropdownMenuOptions = {
  navActionItemFilter: (subjectName: string) => boolean;
  subject: string;
};

export type MenuSection = {
  items: NavItem[] | NavItem[][];
  title: string;
};

function useDropdownMenus({ subject, navActionItemFilter }: DropdownMenuOptions) {
  const pathname = usePathname();
  const { intlPrefix } = extractPathProps(pathname);
  let subjectGroups;
  let dropdownLocations;

  switch (intlPrefix) {
    case '/ca':
      subjectGroups = EN_CA_SUBJECT_GROUPS;
      dropdownLocations = EN_CA_DROPDOWN_LOCATIONS;
      break;
    case '/gb':
      subjectGroups = EN_GB_SUBJECT_GROUPS;
      dropdownLocations = EN_GB_DROPDOWN_LOCATIONS;
      break;
    default:
      subjectGroups = EN_SUBJECT_GROUPS;
      dropdownLocations = EN_DROPDOWN_LOCATIONS;
  }

  const locationMenuItems = useMemo<MenuSection>(() => {
    const items = Object.entries(dropdownLocations).map(([locale, localeName]) => ({
      componentProps: {
        href: `${subject.toLocaleLowerCase()}-tutors-${locale}`,
      },
      role: 'action' as const,
      text: `${localeName} Tutors`,
    }));

    return {
      items,
      title: 'Tutors By Location',
    };
  }, [subject]);

  const subjectMenuItems = useMemo<MenuSection>(() => {
    const items = subjectGroups.map(([subjectGroupDisplayName, subjects]) => {
      const navSubHeader = {
        role: 'subheader',
        text: subjectGroupDisplayName,
      } as NavSubheader;

      const navActionItems = Object.entries(subjects)
        .filter(([subjectShortName]) => navActionItemFilter(subjectShortName))
        .map(
          ([subjectShortName, subjectGroupDisplayName]) =>
            ({
              componentProps: {
                href: `${subjectShortName}-tutors`,
              },
              role: 'action',
              text: `${subjectGroupDisplayName} Tutors`,
            } as NavAction)
        );

      return [navSubHeader, ...navActionItems];
    });

    return {
      items: groupBySize(items),
      title: 'Tutors By Subject',
    };
  }, [navActionItemFilter]);

  return { locationMenuItems, subjectMenuItems };
}

export default useDropdownMenus;
