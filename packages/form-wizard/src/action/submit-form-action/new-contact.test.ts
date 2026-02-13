import fetchMock from 'jest-fetch-mock';
import { get } from 'js-cookie';
import SubmitFormAction from '../submit-form-action';
import newContact from './new-contact';

jest.mock('uuid', () => ({ v4: () => '123456789' }));

fetchMock.enableMocks();

jest.mock('js-cookie', () => ({
  get: jest.fn(),
  set: jest.fn(),
}));

describe('getNewContactPayload', () => {
  const realLocation = window.location;

  afterEach(() => {
    window.location = realLocation;
  });

  it('POSTs to the contact API', async () => {
    fetchMock.mockOnceIf('https://api.example.com/v1/contact/requests', async () => ({
      status: 200,
      body: JSON.stringify({ success: true }),
    }));

    const action = new SubmitFormAction({
      step: {
        _modelApiKey: 'action_submit_form',
        action: 'new_contact',
      },
      formData: {},
      steps: [],
    });

    await expect(newContact(action)).resolves.toEqual({ success: true });
  });

  it('sends a payload of form data', async () => {
    const location = new URL('https://www.example.com/?vtcampaign=test_campaign&page=1');
    delete window.location;
    window.location = location as any;

    (get as jest.Mock).mockReturnValue('https://www.example.com/stuff');

    fetchMock.mockOnceIf('https://api.example.com/v1/contact/requests', async () => ({
      status: 200,
      body: JSON.stringify({ success: true }),
    }));

    const action = new SubmitFormAction({
      step: {
        _modelApiKey: 'action_submit_form',
        action: 'new_contact',
      },
      formData: {
        full_name: 'Bob Jones',
        country_code: 'CA',
        zip_code: '23432',
        email: 'bob@example.com',
        phone_number: '+1234234234',
        dialer_consent_accepted: true,
        tutoring_type: ['1-on-1'],
        subjects: ['Math', 'English', 'Biology'],
        extra_info: 'Help',
        ab_test_variant: 'variant',
      },
      steps: [],
    });

    await newContact(action);

    expect(fetch).toHaveBeenCalledWith('https://api.example.com/v1/contact/requests', {
      body: JSON.stringify({
        data: {
          name: {
            full_name: 'Bob Jones',
          },
          contact_details: {
            email: 'bob@example.com',
            phone: '+1234234234',
            dialer_consent_accepted: true,
          },
          location: {
            country_code: 'CA',
            zip_code: '23432',
          },
          tutoring_preferences: {
            types: ['1-on-1'],
            subjects: ['Math', 'English', 'Biology'],
          },
          page: 'https://www.example.com/?vtcampaign=test_campaign',
          visitor_id: '123456789',
          referer: 'https://www.example.com/stuff',
          landing_page: 'https://www.example.com/stuff',
          message: 'tutoring_type: 1-on-1 | extra_info: Help',
          ab_test_variant: 'variant',
          'lead_form.tutoring_type': ['1-on-1'],
          'lead_form.extra_info': 'Help',
        },
      }),
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'POST',
      credentials: 'include',
      mode: 'cors',
      redirect: 'follow',
    });
  });
});
