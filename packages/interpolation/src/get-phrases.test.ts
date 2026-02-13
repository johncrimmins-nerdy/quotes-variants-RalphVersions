import getPhrases, { allPhrases } from './get-phrases';

describe('getPhrases', () => {
  it('returns default phrases when no conditions are provided', () => {
    const phrases = getPhrases();

    expect(phrases).toEqual(allPhrases.phrases);
  });

  it('returns phrases for children when condition matches "child"', () => {
    const phrases = getPhrases({ who_needs_help: 'child' });

    expect(phrases).toEqual(allPhrases.conditionalPhrases[0].phrases);
  });

  it('returns phrases for others when condition matches "other"', () => {
    const phrases = getPhrases({ who_needs_help: 'other' });

    expect(phrases).toEqual(allPhrases.conditionalPhrases[1].phrases);
  });

  it('returns default phrases when condition does not match any case', () => {
    const phrases = getPhrases({ who_needs_help: 'unmatched_case' });

    expect(phrases).toEqual(allPhrases.phrases);
  });
});
