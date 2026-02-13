import hasEnablement from './has-enablement';

describe('hasEnablement', () => {
  it('returns true if the user has the enablement', () => {
    const me = {
      students: [
        {
          enablements: [
            {
              product: {
                short_name: 'enablement-1',
              },
            },
          ],
        },
      ],
    };

    expect(hasEnablement(me as any, 'enablement-1')).toBe(true);
  });

  it('returns false if the user does not have the enablement', () => {
    const me = {
      students: [
        {
          enablements: [
            {
              product: {
                short_name: 'enablement-1',
              },
            },
          ],
        },
      ],
    };

    expect(hasEnablement(me as any, 'enablement-2')).toBe(false);
  });

  it('returns false if the user has no students', () => {
    const me = {
      students: [],
    };

    expect(hasEnablement(me as any, 'enablement-1')).toBe(false);
  });

  it('returns false if the user has no enablements', () => {
    const me = {
      students: [
        {
          enablements: [],
        },
      ],
    };

    expect(hasEnablement(me as any, 'enablement-1')).toBe(false);
  });
});
