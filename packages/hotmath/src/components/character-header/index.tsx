function CharacterHeader({ character }: { character: string }) {
  return (
    <>
      <a
        className="top-[-150px] block relative"
        id={`concept-review-topics-${character.toLocaleLowerCase()}`}
      />
      <h2 className="text-2xl py-2 mb-4 border-b-gray-200 border-b">{character}</h2>
    </>
  );
}

export default CharacterHeader;
