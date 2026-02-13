import dig from './dig';

const test_object = {
  query: '',
  page: { size: 10, current: 1 },
  filters: {
    all: [
      {
        business_units: 'VSD',
      },
      {
        subjects: ['Science', 'Test Prep'],
      },
    ],
  },
};

it('will return a deeply nested parameter from an object', () => {
  expect(dig(['page', 'size'], test_object)).toEqual(10);
  expect(dig(['filters', 'all', 0, 'business_units'], test_object)).toEqual('VSD');
  expect(dig(['filters', 'any', 0, 'grades'], test_object)).toBeNull();
});
