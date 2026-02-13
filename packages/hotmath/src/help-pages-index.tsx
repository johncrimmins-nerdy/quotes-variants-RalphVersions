import type { HelpPage } from '../@types/help-page';

import { Fragment } from 'react';
import CharacterHeader from './components/character-header';
import CharacterLinks from './components/character-links';
import HelpPages from './components/help-pages';
import useIndexedHelpPages from './hooks/use-indexed-help-pages';

interface HelpPagesIndexProps {
  helpPages: HelpPage[];
}

export default function HelpPagesIndex({ helpPages }: HelpPagesIndexProps) {
  const indexedHelpPages = useIndexedHelpPages(helpPages);
  return (
    <div className="container-xl py-8 md:py-12 xl:py-18 w-full">
      <h1 className="text-3xl mb-2">Concept Review Topics</h1>
      <CharacterLinks characters={indexedHelpPages.map((ihp) => ihp.character)} />
      {indexedHelpPages.map(({ character, helpPages }) => (
        <Fragment key={character}>
          <CharacterHeader character={character} />
          <HelpPages helpPages={helpPages} />
        </Fragment>
      ))}
    </div>
  );
}
