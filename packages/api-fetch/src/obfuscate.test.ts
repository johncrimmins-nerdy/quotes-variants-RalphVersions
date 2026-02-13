import obfuscateString from './obsfucate';

describe('obfuscateString', () => {
  it('should obfuscate multiple fields', () => {
    const input = '{"name":"John Doe","email":"johndoe@example.com","address":"123 Main St"}';
    const expectedOutput = '{"name":**MASKED**,"email":**MASKED**,"address":**MASKED**}';
    expect(obfuscateString(input)).toBe(expectedOutput);
  });

  it('should not obfuscate some fields', () => {
    const input = '{"product":"Laptop","price":1200}';
    const expectedOutput = input;
    expect(obfuscateString(input)).toBe(expectedOutput);
  });

  it('should return the original string on invalid JSON or no matching fields', () => {
    const input = 'Invalid JSON string';
    expect(obfuscateString(input)).toBe(input);
  });

  it('should stringify an object', () => {
    const input = { name: 'John Doe', email: 'something' };
    expect(obfuscateString(input as any)).toBe('{"name":**MASKED**,"email":**MASKED**}');
  });

  it('should not crash or throw errors when given unexpected values', () => {
    const input = '';
    const expectedOutput = '';
    expect(obfuscateString(input)).toBe(expectedOutput);
    expect(obfuscateString(null)).toBe(null);
    expect(obfuscateString(undefined)).toBe(undefined);
    expect(obfuscateString(123 as any)).toBe(123);
  });
});
