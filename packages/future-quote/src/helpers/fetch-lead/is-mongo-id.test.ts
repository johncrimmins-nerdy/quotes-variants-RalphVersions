import isMongoId from './is-mongo-id';

describe('isMongoId', () => {
  it('returns true for valid Mongo ObjectId (lowercase)', () => {
    expect(isMongoId('69419eb133b19f94e95a2b58')).toBe(true);
  });

  it('returns true for valid Mongo ObjectId (uppercase)', () => {
    expect(isMongoId('69419EB133B19F94E95A2B58')).toBe(true);
  });

  it('returns true for valid Mongo ObjectId (mixed case)', () => {
    expect(isMongoId('69419eB133b19F94e95A2b58')).toBe(true);
  });

  it('returns false for legacy UUID format', () => {
    expect(isMongoId('3e79b0df-2650-4414-bc06-f60278ee4b50')).toBe(false);
  });

  it('returns false for numeric ID', () => {
    expect(isMongoId('12345')).toBe(false);
  });

  it('returns false for string shorter than 24 chars', () => {
    expect(isMongoId('69419eb133b19f94e95a2b5')).toBe(false);
  });

  it('returns false for string longer than 24 chars', () => {
    expect(isMongoId('69419eb133b19f94e95a2b580')).toBe(false);
  });

  it('returns false for string with non-hex characters', () => {
    expect(isMongoId('69419eb133b19f94e95a2bgg')).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(isMongoId('')).toBe(false);
  });
});
