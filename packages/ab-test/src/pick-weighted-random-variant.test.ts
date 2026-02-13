import pickWeightedRandomVariant from './pick-weighted-random-variant';

describe('pickWeightedRandomVariant', () => {
  it('correctly picks the "control" variant for a low random number', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1);
    const variants = {
      control: { data: {}, percent: 20 },
      variant: {
        data: { _modelApiKey: 'nme_page', slug: 'future-quote-2' },
        percent: 80,
      },
    };

    expect(pickWeightedRandomVariant(variants)).toEqual('control');
  });

  it('correctly picks the "variant" for a higher random number', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const variants = {
      control: { data: {}, percent: 20 },
      variant: {
        data: { _modelApiKey: 'nme_page', slug: 'future-quote-2' },
        percent: 80,
      },
    };

    expect(pickWeightedRandomVariant(variants)).toEqual('variant');
  });
});
