import createId from './create-id';

describe('createId', () => {
  it('generates a unique ID', () => {
    const idOne = createId();
    expect(idOne).toEqual('_generated_id');
  });
});
