import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import patchContactRequest from './patch-contact-request';

jest.mock('@nrdy-marketing-engine/api-fetch', () => ({
  apiFetch: jest.fn(() => Promise.resolve({ data: {} })),
}));

describe('patchContactRequest', () => {
  it('calls apiFetch with the patch contact request', () => {
    patchContactRequest({
      correlationId: '123',
      phoneNumber: '+17025254444',
      body: [
        {
          op: 'replace',
          path: 'contact_details/dialer_consent_accepted',
          value: 'true',
        },
        {
          op: 'replace',
          path: 'callback_time',
          value: '2023-04-05T15:05:39.756Z',
        },
        {
          op: 'replace',
          path: 'contact_details/phone',
          value: '+17025254444',
        },
      ],
    });

    expect(apiFetch).toHaveBeenCalledWith(
      '/v1/contact/requests?correlationId=123&phoneNumber=%2B17025254444',
      {
        body: '[{"op":"replace","path":"contact_details/dialer_consent_accepted","value":"true"},{"op":"replace","path":"callback_time","value":"2023-04-05T15:05:39.756Z"},{"op":"replace","path":"contact_details/phone","value":"+17025254444"}]',
        method: 'PATCH',
      }
    );
  });
});
