import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { trackMetaQuoteViewed } from '@nrdy-marketing-engine/tracking/src/experiment/meta-pixel';
import {
  sendQuotePageViewEvent,
  setQuoteExperimentSession,
} from '@nrdy-marketing-engine/tracking/src/experiment/quote-experiment';
import { segmentPageView } from '@nrdy-marketing-engine/tracking/src/trackers/segment-tracker';
import { useMediaQuery } from '@nrdy-marketing-engine/use-media-query';
import { render, waitFor } from '@testing-library/react';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import MembershipPlanContainer from '.';
import { MembershipPlan } from '../types';

jest.mock('@nrdy-marketing-engine/use-media-query');
jest.mock('launchdarkly-react-client-sdk', () => ({
  useLDClient: jest.fn(),
}));

jest.mock('@nrdy-marketing-engine/tracking/src/experiment/checkout-experiment', () => ({
  sendQuotesLoadedEvent: jest.fn(),
}));

jest.mock('@nrdy-marketing-engine/tracking/src/experiment/quote-experiment', () => ({
  sendQuotePageViewEvent: jest.fn(),
  setQuoteExperimentSession: jest.fn(),
}));

jest.mock('@nrdy-marketing-engine/tracking/src/trackers/segment-tracker', () => ({
  segmentPageView: jest.fn(),
}));

jest.mock('@nrdy-marketing-engine/tracking/src/experiment/meta-pixel', () => ({
  trackMetaQuoteViewed: jest.fn(),
}));

const mockUseMediaQuery = useMediaQuery as jest.MockedFunction<typeof useMediaQuery>;
const mockUseLDClient = useLDClient as jest.MockedFunction<typeof useLDClient>;
const mockVariation = jest.fn();
const mockSendQuotePageViewEvent = sendQuotePageViewEvent as jest.MockedFunction<
  typeof sendQuotePageViewEvent
>;
const mockSetQuoteExperimentSession = setQuoteExperimentSession as jest.MockedFunction<
  typeof setQuoteExperimentSession
>;
const mockSegmentPageView = segmentPageView as jest.MockedFunction<typeof segmentPageView>;
const mockTrackMetaQuoteViewed = trackMetaQuoteViewed as jest.MockedFunction<
  typeof trackMetaQuoteViewed
>;

// Helper to manage mock flag state
const mockFlags: Record<string, any> = {};

const setupMockVariation = (flagName: string, value: any) => {
  mockFlags[flagName] = value;
  mockVariation.mockImplementation((flagKey: string, defaultValue?: any) => {
    if (flagKey in mockFlags) return mockFlags[flagKey];
    // Default values for flags not explicitly set
    if (flagKey === 'ECOMM-608-international-quotes') return true;
    if (flagKey === 'ECOMM-500') return 'control';
    return defaultValue;
  });
};

const resetMockFlags = () => {
  Object.keys(mockFlags).forEach((key) => delete mockFlags[key]);
  mockVariation.mockImplementation((flagKey: string, defaultValue?: any) => {
    // Default values
    if (flagKey === 'ECOMM-608-international-quotes') return true;
    if (flagKey === 'ECOMM-500') return 'control';
    return defaultValue;
  });
};

const plans: MembershipPlan[] = [
  {
    collateralUrl: '',
    heading: 'item one',
    eyebrow: 'eyebrow',
    subheading: 'subheading',
    checkmarks: [
      {
        content: 'checkmark 1',
      },
      {
        content: 'checkmark 2',
      },
      {
        content: 'checkmark 3',
      },
    ],
    price: '999',
    currency: 'USD',
    period: 'month',
    itemCatalogId: '1',
  },
  {
    collateralUrl: '',
    heading: 'item two',
    eyebrow: 'eyebrow',
    subheading: 'subheading',
    checkmarks: [
      {
        content: 'checkmark 1',
      },
      {
        content: 'checkmark 2',
      },
      {
        content: 'checkmark 3',
      },
    ],
    price: '999',
    currency: 'USD',
    period: 'month',
    itemCatalogId: '2',
  },
  {
    collateralUrl: '',
    heading: 'item three',
    eyebrow: 'eyebrow',
    subheading: 'subheading',
    checkmarks: [
      {
        content: 'checkmark 1',
      },
      {
        content: 'checkmark 2',
      },
      {
        content: 'checkmark 3',
      },
    ],
    price: '999',
    currency: 'USD',
    period: 'month',
    itemCatalogId: '2',
    discount: '10%',
    priceBeforeDiscount: '$1098.9',
  },
  {
    collateralUrl: '',
    heading: 'item three',
    eyebrow: 'eyebrow',
    subheading: 'subheading',
    checkmarks: [
      {
        content: 'checkmark 1',
      },
      {
        content: 'checkmark 2',
      },
      {
        content: 'checkmark 3',
      },
    ],
    price: '100',
    currency: 'USD',
    period: 'month',
    itemCatalogId: '2',
    discount: '11',
    priceBeforeDiscount: '110',
  },
];

const heading = buildSimpleStructuredText('heading');
const footer = buildSimpleStructuredText('footer');

describe('MembershipPlanContainer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLDClient.mockReturnValue({
      variation: mockVariation,
    } as any);
    // Reset to default flag values
    resetMockFlags();
  });

  it('renders successfully', () => {
    mockUseMediaQuery.mockReturnValue([false]);

    const { getAllByText } = render(
      <MembershipPlanContainer
        footer={footer}
        heading={heading}
        itemButtonText="Select"
        plans={plans}
        quotes={[]}
      />
    );

    expect(getAllByText('Select').length).toBe(plans.length);
  });
  it('renders successfully with discount included symbols', () => {
    mockUseMediaQuery.mockReturnValue([false]);

    const { getAllByText } = render(
      <MembershipPlanContainer
        footer={footer}
        heading={heading}
        itemButtonText="Select"
        plans={plans}
        quotes={[]}
      />
    );

    expect(getAllByText('10% off').length).toBe(1);
    expect(getAllByText('$1098.9').length).toBe(1);
  });
  it('renders successfully with discount without symbols', () => {
    mockUseMediaQuery.mockReturnValue([false]);

    const { getAllByText } = render(
      <MembershipPlanContainer
        footer={footer}
        heading={heading}
        itemButtonText="Select"
        plans={plans}
        quotes={[]}
      />
    );

    expect(getAllByText('11% off').length).toBe(1);
    expect(getAllByText('$110').length).toBe(1);
  });
  it('renders successfully with dynamic heading', () => {
    mockUseMediaQuery.mockReturnValue([false]);

    const { getByText } = render(
      <MembershipPlanContainer
        dynamicHeading
        footer={footer}
        heading={heading}
        itemButtonText="Select"
        lead={
          {
            first_name: 'Vt',
            students: [{ first_name: 'Bob', subjects: [{ name: 'Math' }] }],
          } as any
        }
        plans={plans}
        quotes={[]}
      />
    );

    expect(getByText('We are so excited to work with Bob.')).toBeInTheDocument();
    expect(getByText(/Please find your personalized program options below/)).toBeInTheDocument();
  });

  it('renders successfully with collateral', () => {
    mockUseMediaQuery.mockReturnValue([false]);

    const { getByText } = render(
      <MembershipPlanContainer
        collateral={{
          cover: { url: 'http:vt.com' },
          link: 'http:vt.com',
          subject: 'Explore our Tutoring',
        }}
        dynamicHeading
        footer={footer}
        heading={heading}
        itemButtonText="Select"
        lead={{ first_name: 'Vt', students: [] } as any}
        plans={plans}
        quotes={[]}
      />
    );

    expect(getByText('We are so excited to work with you, Vt.')).toBeInTheDocument();
    expect(getByText(/Please find your personalized program options below/)).toBeInTheDocument();
  });

  it('should call quote experiment and segment tracking functions on mount', () => {
    mockUseMediaQuery.mockReturnValue([false]);

    render(
      <MembershipPlanContainer
        footer={footer}
        heading={heading}
        itemButtonText="Select"
        plans={plans}
        quotes={[]}
      />
    );

    expect(mockSetQuoteExperimentSession).toHaveBeenCalledTimes(1);
    expect(mockSendQuotePageViewEvent).toHaveBeenCalledTimes(1);
    expect(mockSegmentPageView).toHaveBeenCalledTimes(1);
  });

  it('should call trackMetaQuoteViewed with lead data on mount', async () => {
    // Arrange
    mockUseMediaQuery.mockReturnValue([false]);
    const lead = {
      uuid: 'test-lead-uuid',
      email: 'test@example.com',
      first_name: 'John',
      last_name: 'Doe',
      students: [],
    } as any;

    // Act
    render(
      <MembershipPlanContainer
        footer={footer}
        heading={heading}
        itemButtonText="Select"
        lead={lead}
        plans={plans}
        quotes={[]}
      />
    );

    // Assert
    await waitFor(() => {
      expect(mockTrackMetaQuoteViewed).toHaveBeenCalledTimes(1);
    });
    expect(mockTrackMetaQuoteViewed).toHaveBeenCalledWith({
      additionalData: { lead_uuid: 'test-lead-uuid' },
      userData: {
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
      },
    });
  });

  it('should call trackMetaQuoteViewed with empty lead_uuid when no lead provided', async () => {
    // Arrange
    mockUseMediaQuery.mockReturnValue([false]);

    // Act
    render(
      <MembershipPlanContainer
        footer={footer}
        heading={heading}
        itemButtonText="Select"
        plans={plans}
        quotes={[]}
      />
    );

    // Assert
    await waitFor(() => {
      expect(mockTrackMetaQuoteViewed).toHaveBeenCalled();
    });
    expect(mockTrackMetaQuoteViewed).toHaveBeenCalledWith({
      additionalData: { lead_uuid: '' },
      userData: {
        email: undefined,
        firstName: undefined,
        lastName: undefined,
      },
    });
  });
});
