import { Skeleton } from '@mui/material';
import CharacterHeader from '@nrdy-marketing-engine/hotmath/src/components/character-header';
import CharacterLinks from '@nrdy-marketing-engine/hotmath/src/components/character-links';
import { Fragment } from 'react';

const CHARACTERS = '#ABCDEFGHIJKLMNOPQRSTUVWYZ'.split('');

export default function LoadingIndexPage() {
  return (
    <div className="container-xl py-8 md:py-12 xl:py-18 w-full">
      <h1 className="text-3xl mb-2">Concept Review Topics</h1>
      <CharacterLinks characters={CHARACTERS} />
      {CHARACTERS.map((character) => (
        <Fragment key={character}>
          <CharacterHeader character={character} />
          <Skeleton
            color="white"
            sx={{ height: { md: 40, xs: 80 }, marginBottom: '1rem' }}
            variant="rectangular"
            width="50%"
          />
        </Fragment>
      ))}
    </div>
  );
}
