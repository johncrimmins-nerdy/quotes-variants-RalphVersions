import { track } from '@nrdy-marketing-engine/tracking';
import { CartState, Client } from '../../../@types/cart-state';
import createStudent from '../user/create-student';
import getStudents from '../user/fetch-student';
import getPaymentToken from './get-payment-token';
import makePurchase from './make-purchase';
import Payment from './payment';

jest.mock('braintree-web-drop-in', () => ({
  create: jest.fn((options, callback) => callback(null, 'client')),
}));

jest.mock('../user/create-student');
jest.mock('./make-purchase');
jest.mock('./get-payment-token');
jest.mock('../user/fetch-student');

const mockRequestPaymentMethod = jest.fn(() => Promise.resolve('payload'));
const mockCreateStudent = createStudent as jest.Mock;
const mockMakePurchase = makePurchase as jest.Mock;
const mockGetPaymentToken = getPaymentToken as jest.Mock;
const mockFetchStudents = getStudents as jest.Mock;

jest.mock('@nrdy-marketing-engine/tracking', () => ({ track: jest.fn().mockResolvedValue({}) }));
const mockTrack = track as jest.MockedFunction<typeof track>;

beforeEach(() => mockTrack.mockClear());

const mockClient: Client = {
  email: 'email',
  password: '',
  firstName: 'name',
  lastName: '',
  countryCode: 'US',
  id: '1',
  jurisdictionId: 1,
  uuid: 'clientUid',
};

describe('Payment', () => {
  it('should build', async () => {
    mockGetPaymentToken.mockResolvedValue('token');
    const payment = new Payment();

    await expect(payment.build()).resolves.toBe(payment);
    expect(payment.client).toBe('client');
  });

  it('should submit', async () => {
    const payment = new Payment();

    payment.client = {
      requestPaymentMethod: mockRequestPaymentMethod,
    } as any;

    mockCreateStudent.mockResolvedValue({ uuid: 'uuid' });
    mockMakePurchase.mockResolvedValue({ uuid: 'uuid' });
    mockFetchStudents.mockResolvedValue([{ uuid: 'uuid' }]);

    const cartState: CartState = {
      client: {
        uuid: 'clientUid',
        firstName: 'firstName',
        email: 'email',
      },
    };

    await expect(payment.submit(cartState)).resolves.toEqual({ uuid: 'uuid' });
  });

  it('should always fetch students to check if they exist', async () => {
    const payment = new Payment();

    payment.client = {
      requestPaymentMethod: mockRequestPaymentMethod,
    } as any;

    mockCreateStudent.mockRejectedValue({});
    mockFetchStudents.mockResolvedValue([{ uuid: 'uuid' }]);
    mockMakePurchase.mockResolvedValue({ uuid: 'uuid' });

    const cartState: CartState = {
      client: {
        uuid: 'clientUid',
        firstName: 'firstName',
        email: 'email',
      },
    };

    await expect(payment.submit(cartState)).resolves.toEqual({ uuid: 'uuid' });
  });

  it('Creates a student when the api response is empty', async () => {
    const payment = new Payment();

    payment.client = {
      requestPaymentMethod: mockRequestPaymentMethod,
    } as any;

    mockCreateStudent.mockResolvedValue({ uuid: 'uuid' });
    mockFetchStudents.mockResolvedValue([]);
    mockMakePurchase.mockResolvedValue({ uuid: 'uuid' });

    const cartState: CartState = {
      client: {
        uuid: 'clientUid',
        firstName: 'firstName',
        email: 'email',
      },
    };

    await expect(payment.submit(cartState)).resolves.toEqual({ uuid: 'uuid' });
  });

  it('calls cart tracking when create fails', async () => {
    const payment = new Payment(mockClient);

    payment.client = {
      requestPaymentMethod: mockRequestPaymentMethod,
    } as any;

    mockCreateStudent.mockRejectedValue({ message: 'Unable to create student' });

    const cartState: CartState = {
      client: {
        uuid: 'clientUid',
        firstName: 'name',
        email: 'email',
      },
    };

    await expect(payment.submit(cartState)).rejects.toThrow(
      new Error(
        'Unexpected error, unable to create or fetch student - client_uuid: clientUid, Error - {"message":"Unable to create student"}'
      )
    );
  });

  it('does not proceed with checkout if unable to create or fetch student', async () => {
    const payment = new Payment();

    payment.client = {
      requestPaymentMethod: mockRequestPaymentMethod,
    } as any;

    payment.userClient = {
      uuid: 'clientUid',
      firstName: 'name',
      email: 'email',
    };

    mockCreateStudent.mockResolvedValue(null);
    mockFetchStudents.mockResolvedValue(null);

    const cartState: CartState = {
      client: {
        uuid: 'clientUid',
        firstName: 'name',
        email: 'email',
      },
    };

    await expect(payment.submit(cartState)).rejects.toThrow(
      new Error('Unexpected error, unable to request payment method - ' + payment.userClient.uuid)
    );
  });
});
