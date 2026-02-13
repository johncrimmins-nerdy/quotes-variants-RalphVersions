import { verifyObjectOnInput } from './verify-input-value';

describe('verifyObjectOnInput', () => {
  it('calls onInput with the value wrapped in an object if value is not an object', () => {
    const mockOnInput = jest.fn();
    const value = 'testValue';
    const field = { name: 'testName', type: 'text' };

    verifyObjectOnInput(value, field, mockOnInput);

    expect(mockOnInput).toHaveBeenCalledWith({ testName: 'testValue' });
  });

  it('calls onInput with the value directly if value is an object', () => {
    const mockOnInput = jest.fn();
    const value = { key: 'value' };
    const field = { name: 'testName', type: 'text' };

    verifyObjectOnInput(value, field, mockOnInput);

    expect(mockOnInput).toHaveBeenCalledWith({ key: 'value' });
  });

  it('uses the field type as the key if name is not provided', () => {
    const mockOnInput = jest.fn();
    const value = 'testValue';
    const field = { type: 'email' }; // Name is omitted

    verifyObjectOnInput(value, field, mockOnInput);

    expect(mockOnInput).toHaveBeenCalledWith({ email: 'testValue' });
  });

  it('handles non-object primitive values correctly', () => {
    const mockOnInput = jest.fn();
    const field = { name: 'testBoolean', type: 'checkbox' };

    // Testing with a boolean value
    verifyObjectOnInput(true, field, mockOnInput);
    expect(mockOnInput).toHaveBeenCalledWith({ testBoolean: true });

    // Resetting mock function's calls for the next assertion
    mockOnInput.mockReset();

    // Testing with a number value
    verifyObjectOnInput(123, field, mockOnInput);
    expect(mockOnInput).toHaveBeenCalledWith({ testBoolean: 123 });
  });
});
