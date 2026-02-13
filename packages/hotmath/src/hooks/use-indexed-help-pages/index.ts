import { HelpPage, IndexedHelpPage } from '@nrdy-marketing-engine/hotmath/@types/help-page';
import { useMemo } from 'react';

const NON_ALPHA_REGEX = /^[^A-Za-z]/;
const CHARACTERS = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const helpPageStartsWith = (helpPage: HelpPage, character: string) => {
  const isNumberCheck = character === '#';
  if (isNumberCheck) return helpPage.title.match(NON_ALPHA_REGEX);

  return helpPage.title.toLocaleUpperCase().startsWith(character);
};

const anyHelpPageStartsWith = (helpPages: HelpPage[], character: string) =>
  helpPages.some((helpPage) => helpPageStartsWith(helpPage, character));

const firstCharactersForHelpPages = (helpPages: HelpPage[]) =>
  CHARACTERS.filter((character) => anyHelpPageStartsWith(helpPages, character));

const helpPagesGroupedByFirstCharacter = (helpPages: HelpPage[]) => {
  const characters = firstCharactersForHelpPages(helpPages);
  return characters.map((character) => ({
    character,
    helpPages: helpPages.filter((helpPage) => helpPageStartsWith(helpPage, character)),
  }));
};

/**
 * Takes an array of HelpPages, and returns an index by grouping them by first character.
 *
 *     [ pageOne, pageTwo => [{ character: 'A', pages: [ ...] }, ... ]
 */
const useIndexedHelpPages = (helpPages: HelpPage[]) =>
  useMemo<IndexedHelpPage[]>(() => helpPagesGroupedByFirstCharacter(helpPages), [helpPages]);

export default useIndexedHelpPages;
