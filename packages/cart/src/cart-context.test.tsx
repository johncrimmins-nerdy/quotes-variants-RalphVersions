import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { render, waitFor } from '@testing-library/react';
import trackCartInteraction from './api/track/track-cart-interaction';
import Cart from './cart';
import CartProvider from './cart-context';
import useCatalogItemFetch from './hooks/use-catalog-item-fetch';
import useConvertUserToClient, {
  ConvertUserToClientState,
} from './hooks/use-convert-user-to-client';

jest.mock('./hooks/use-fetch-client-data');

jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

jest.mock('./hooks/use-catalog-item-fetch');
const mockUseCatalogItemFetch = useCatalogItemFetch as jest.MockedFunction<
  typeof useCatalogItemFetch
>;

jest.mock('./api/track/track-cart-interaction');
const mockTrackCartInteraction = trackCartInteraction as jest.MockedFunction<
  typeof trackCartInteraction
>;

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
}));

jest.mock('./hooks/use-convert-user-to-client');
const mockUseConvertUserToClient = useConvertUserToClient as jest.MockedFunction<
  typeof useConvertUserToClient
>;

describe('CartContext', () => {
  beforeEach(() => {
    mockUseConvertUserToClient.mockReturnValue({
      convertUserToClientState: ConvertUserToClientState.INITIAL,
    } as any);
  });
  afterEach(() => {
    jest.clearAllMocks();
  });
  it('shows create account step if user fetch has concluded and is undefined', async () => {
    const mockConvertUserAndStore = jest.fn().mockResolvedValue({});
    mockUseUserContext.mockReturnValue({
      user: undefined,
      loading: false,
      convertUserAndStore: mockConvertUserAndStore,
    } as any);
    mockUseCatalogItemFetch.mockReturnValue({
      loading: false,
      catalogItem: undefined,
      missingCatalogItem: true,
      error: new Error('some error'),
    } as any);
    const { findByText } = render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );
    expect(await findByText('Create Account')).toBeInTheDocument();
  });

  it('shows missing cart when catalogFetch has concluded and is marked as missing', async () => {
    mockUseUserContext.mockReturnValue({
      user: {
        entity: {
          is_client: true,
          email: 'a@none.com',
          first_name: 'John',
          last_name: 'Doe',
          id: '1234',
          client_uuid: 'abc-123',
        },
      },
      loading: false,
    } as any);
    mockUseCatalogItemFetch.mockReturnValue({
      loading: false,
      catalogItem: {
        id: 1,
        name: 'something',
      },
      cartJurisdictionId: 1,
      missingCatalogItem: true,
      fetchError: new Error('some error'),
    } as any);

    const { findByText } = render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );

    await waitFor(async () => {
      expect(await findByText('Sorry,')).toBeInTheDocument();
      expect(await findByText("we're unable to complete checkout.")).toBeInTheDocument();
      expect(mockTrackCartInteraction).toHaveBeenCalledWith(
        'cart_missing_failure',
        'Cart',
        'Missing Catalog Item',
        { clientUuid: 'abc-123', error: undefined },
        'Error: undefined'
      );
    });
  });
  it('shows account step and calls trackCartInteraction when user is a tutor or student', async () => {
    mockUseUserContext.mockReturnValue({
      user: {
        entity: {
          is_client: true,
          email: 'a@none.com',
          first_name: 'John',
          last_name: 'Doe',
          id: '1234',
          client_uuid: 'abc-123',
          role: 'tutor',
        },
      },
      loading: false,
    } as any);
    mockUseCatalogItemFetch.mockReturnValue({
      loading: false,
      catalogItem: {
        id: 1,
        name: 'something',
      },
      cartJurisdictionId: 1,
      missingCatalogItem: false,
      errorMessage: null,
    } as any);

    const { findByText } = render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );

    await waitFor(async () => {
      expect(await findByText('Create Account')).toBeInTheDocument();
    });
  });

  it('shows account step when theres conversion failure', async () => {
    mockUseUserContext.mockReturnValue({
      user: {
        entity: {
          is_client: true,
          email: 'a-secondary@none.com',
          first_name: 'John',
          last_name: 'Doe',
          id: '1234',
          client_uuid: 'abc-123',
          role: 'pt_user',
        },
      },
      loading: false,
    } as any);
    mockUseCatalogItemFetch.mockReturnValue({
      loading: false,
      catalogItem: {
        id: 1,
        name: 'something',
      },
      cartJurisdictionId: 1,
      missingCatalogItem: false,
      errorMessage: null,
    } as any);

    mockUseConvertUserToClient.mockReturnValue({
      convertUserToClientState: ConvertUserToClientState.FAIL,
    } as any);

    const { findByText } = render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );

    await waitFor(async () => {
      expect(await findByText('Create Account')).toBeInTheDocument();
    });
  });
});

describe('convert practice test user to client', () => {
  beforeAll(() => {
    require('./hooks/use-convert-user-to-client').default = jest.requireActual(
      './hooks/use-convert-user-to-client'
    ).default;
  });
  const clientlessUser = {
    entity: {
      client_id: null,
      client_uuid: null,
      email: 'a@none.com',
      first_name: 'someone',
      is_client: false,
      last_name: 'something',
      role: 'pt_user',
      id: '1234',
      token: '',
    },
    token: {
      roles: ['pt_user'],
    },
  };
  const catalogItem = {
    loading: false,
    catalogItem: {
      id: 1,
      name: 'something',
    },
    cartJurisdictionId: 1,
    missingCatalogItem: {
      catalogItem: null,
      fetchError: new Error('some error'),
    },
    errorMessage: null,
  } as any;

  it('converts a practice test user into a client user & calls track interaction', async () => {
    const mockConvertUserAndStore = jest.fn().mockResolvedValue({ result: 'success' });
    mockUseUserContext.mockReturnValue({
      user: clientlessUser,
      convertUserAndStore: mockConvertUserAndStore,
    } as any);
    mockUseCatalogItemFetch.mockReturnValue({
      loading: false,
      catalogItem,
      missingCatalogItem: false,
      error: null,
      fetchAttempted: true,
    });

    render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );

    await waitFor(async () => {
      expect(mockConvertUserAndStore).toHaveBeenCalled();
      expect(trackCartInteraction).toHaveBeenCalledWith(
        'checkout_pt_user_convert_to_client_success',
        'User Conversion',
        'Convert success',
        { clientUuid: undefined },
        { result: 'success' }
      );
    });
  });

  it('calls trackCartInteraction on failure', async () => {
    const mockConvertUserAndStore = jest.fn().mockRejectedValue('test error');
    mockUseUserContext.mockReturnValue({
      user: clientlessUser,
      convertUserAndStore: mockConvertUserAndStore,
    } as any);

    render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );

    await waitFor(async () => {
      expect(mockConvertUserAndStore).toHaveBeenCalled();
      expect(trackCartInteraction).toHaveBeenCalledWith(
        'checkout_pt_user_convert_to_client_failure',
        'User Conversion',
        'Convert failure',
        { error: 'test error', clientUuid: null },
        undefined
      );
    });
  });

  it('leaves a client user alone and does not try to convert', async () => {
    const mockConvertUserAndStore = jest.fn();
    mockUseUserContext.mockReturnValue({
      user: {
        entity: {
          is_client: true,
          email: 'a@none.com',
          first_name: 'John',
          last_name: 'Doe',
          id: '1234',
          client_uuid: 'abc-123',
        },
        token: {
          roles: ['client'],
        },
      },
      loading: false,
      convertUserAndStore: mockConvertUserAndStore,
    } as any);
    mockUseCatalogItemFetch.mockReturnValue({
      loading: false,
      catalogItem: {
        id: 1,
        name: 'something',
      },
      cartJurisdictionId: 1,
      missingCatalogItem: false,
      error: null,
      errorMessage: null,
    } as any);
    render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );

    await waitFor(async () => {
      expect(mockConvertUserAndStore).not.toHaveBeenCalled();
    });
  });

  it('does not call convert when user is not defined', async () => {
    const mockConvertUserAndStore = jest.fn();
    mockUseUserContext.mockReturnValue({
      user: undefined,
      loading: false,
      convertUserAndStore: mockConvertUserAndStore,
    } as any);
    mockUseCatalogItemFetch.mockReturnValue({
      loading: false,
      catalogItem: {
        id: 1,
        name: 'something',
      },
      cartJurisdictionId: 1,
      missingCatalogItem: null,
      error: null,
      errorMessage: null,
    } as any);

    render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );

    await waitFor(async () => {
      expect(mockConvertUserAndStore).not.toHaveBeenCalled();
      expect(trackCartInteraction).not.toHaveBeenCalled();
    });
  });
});
