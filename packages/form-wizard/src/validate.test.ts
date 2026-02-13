import React from 'react';
import FormInputPanel from './panel/form-input-panel';
import validate from './validate';

describe('validate', () => {
  let step: React.ComponentProps<typeof FormInputPanel>;

  beforeEach(() => {
    step = {
      _modelApiKey: 'panel_form_input',
      inputFields: [],
      headline: '',
      stepName: '',
      onInput: jest.fn(),
      onBack: jest.fn(),
      onNext: jest.fn(),
      formData: {},
      validationErrors: {},
    };
  });

  it('validates a step with predefined rules', async () => {
    const formData = { email: 'a', full_name: '' };

    // current panel has full_name input but not email
    step.inputFields = [{ type: 'full_name', required: true }];
    await expect(validate(formData, step)).rejects.toEqual({
      full_name: ['Full name is required'],
    });

    // set full name presence but bad format
    formData['full_name'] = 'a';
    await expect(validate(formData, step)).rejects.toEqual({
      full_name: ['Full name must have first and last name', 'Full name is too short'],
    });

    // no errors now
    formData['full_name'] = 'Bob Jones';
    await validate(formData, step);
  });

  it('email', async () => {
    step.inputFields = [{ type: 'email' }];
    await expect(validate({ email: 'a' }, step)).rejects.toEqual({
      email: ['Email is not a valid email'],
    });

    await validate({ email: 'bob@google.com' }, step);
    await validate({ email: null }, step);
  });

  it('zipcode', async () => {
    step.inputFields = [{ type: 'zip_code' }];
    await expect(validate({ zip_code: 'a' }, step)).rejects.toEqual({
      zip_code: ['Zip code is not valid'],
    });

    await validate({ zip_code: '33333' }, step);
    await validate({ zip_code: null }, step);
  });

  it('phone', async () => {
    step.inputFields = [{ type: 'phone_number' }];

    await expect(validate({ phone_number: '12345' }, step)).rejects.toEqual({
      phone_number: ['Phone number is not valid'],
    });

    await validate({ phone_number: '+13433433434' }, step);
    await validate({ phone_number: null }, step);
  });
});

describe('full_name validation', () => {
  let step: React.ComponentProps<typeof FormInputPanel>;

  beforeEach(() => {
    step = {
      _modelApiKey: 'panel_form_input',
      inputFields: [],
      headline: '',
      stepName: '',
      onInput: jest.fn(),
      onBack: jest.fn(),
      onNext: jest.fn(),
      formData: {},
      validationErrors: {},
    };
  });

  it('extra characters in names', async () => {
    step.inputFields = [{ type: 'full_name', required: true }];

    await validate({ full_name: 'Björk Guðmundsdóttir' }, step);
  });

  it('will accept 3 names', async () => {
    step.inputFields = [{ type: 'full_name', required: true }];

    await validate({ full_name: 'Linda Sue Briar' }, step);
  });

  it('will not accept more than 3 names', async () => {
    step.inputFields = [{ type: 'full_name', required: true }];

    await expect(validate({ full_name: 'Linda Sue Marie Briar Johnson' }, step)).rejects.toEqual({
      full_name: ['Full name must have first and last name'],
    });
  });
});
