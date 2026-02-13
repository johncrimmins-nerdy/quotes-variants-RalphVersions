import { sendQuoteCTAClickEvent } from '@nrdy-marketing-engine/tracking/src/experiment/quote-experiment';
import { segmentTrackClick } from '@nrdy-marketing-engine/tracking/src/trackers/segment-tracker';
import { fireEvent, render, waitFor } from '@testing-library/react';
import MembershipPlanCarouselItem from './index';

jest.mock('@nrdy-marketing-engine/tracking/src/experiment/quote-experiment', () => ({
  sendQuoteCTAClickEvent: jest.fn(),
}));

jest.mock('@nrdy-marketing-engine/tracking/src/trackers/segment-tracker', () => ({
  segmentTrackClick: jest.fn(),
}));

const mockSendQuoteCTAClickEvent = sendQuoteCTAClickEvent as jest.MockedFunction<
  typeof sendQuoteCTAClickEvent
>;
const mockSegmentTrackClick = segmentTrackClick as jest.MockedFunction<typeof segmentTrackClick>;

describe('MembershipPlanCarouselItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock window.location.href
    delete (window as any).location;
    (window as any).location = { href: '' };
  });

  const itemButtonText = 'Buy Now';
  const lead = { uuid: 'lead789' } as any;
  const basePlan = {
    id: '193158471',
    checkmarks: [],
    discount: '',
    priceBeforeDiscount: '',
    currency: 'USD',
    eyebrow: '',
    heading: '2 tutoring hours',
    period: 'month',
    price: 199,
    subheading: 'per month',
    itemCatalogId: '39cbb218-db09-4d25-9ddd-abfe909512de',
    recommended: false,
  } as any;

  it('renders with checkout URL when quoteId is present', () => {
    const plan = { ...basePlan, quoteId: 'quote-123' };

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} lead={lead} plan={plan} />
    );

    const link = getByText(itemButtonText).closest('a')?.href;
    expect(link).toBeTruthy();
    expect(link).toContain('/checkout?');
    expect(link).toContain('q=quote-123');
    expect(link).toContain('lead_id=lead789');
    expect(link).not.toContain('catalogItemId=');
  });

  it('renders with catalogItemId when quoteId is not present', () => {
    const plan = { ...basePlan }; // No quoteId

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} lead={lead} plan={plan} />
    );

    const link = getByText(itemButtonText).closest('a')?.href;
    expect(link).toBeTruthy();
    expect(link).toContain('/checkout?');
    expect(link).toContain('lead_id=lead789');
    expect(link).toContain('catalogItemId=39cbb218-db09-4d25-9ddd-abfe909512de');
    expect(link).not.toContain('q=');
  });

  it('renders without lead_id when lead is not provided', () => {
    const plan = { ...basePlan, quoteId: 'quote-123' };

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} plan={plan} />
    );

    const link = getByText(itemButtonText).closest('a')?.href;
    expect(link).toBeTruthy();
    expect(link).toContain('/checkout?');
    expect(link).toContain('q=quote-123');
    expect(link).not.toContain('lead_id=');
    expect(link).not.toContain('catalogItemId=');
  });

  it('renders with minimal URL when no quoteId, no lead, and no catalogItemId', () => {
    const plan = { ...basePlan, itemCatalogId: undefined };

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} plan={plan} />
    );

    const link = getByText(itemButtonText).closest('a')?.href;
    expect(link).toBeTruthy();
    expect(link).toContain('/checkout');
    expect(link).not.toContain('q=');
    expect(link).not.toContain('lead_id=');
    expect(link).not.toContain('catalogItemId=');
  });

  it('prioritizes quoteId over catalogItemId when both are present', () => {
    const plan = { ...basePlan, quoteId: 'quote-123' };

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} lead={lead} plan={plan} />
    );

    const link = getByText(itemButtonText).closest('a')?.href;
    expect(link).toBeTruthy();
    expect(link).toContain('/checkout?');
    expect(link).toContain('q=quote-123');
    expect(link).toContain('lead_id=lead789');
    expect(link).not.toContain('catalogItemId=');
  });

  it('renders the component with correct props passed to PriceCardCarouselItem', () => {
    const plan = { ...basePlan, quoteId: 'quote-123' };

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} lead={lead} plan={plan} />
    );

    const button = getByText(itemButtonText);
    expect(button).toBeInTheDocument();

    const link = button.closest('a');
    expect(link).toHaveAttribute('href');
    expect(link?.href).toContain('/checkout');
  });

  it('should call sendQuoteCTAClickEvent and segmentTrackClick when CTA button is clicked', async () => {
    const plan = { ...basePlan, quoteId: 'quote-123' };
    mockSendQuoteCTAClickEvent.mockResolvedValue();

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} lead={lead} plan={plan} />
    );

    const button = getByText(itemButtonText);

    fireEvent.click(button);

    expect(mockSegmentTrackClick).toHaveBeenCalledTimes(1);
    expect(mockSegmentTrackClick).toHaveBeenCalledWith({
      element_id: 'nme-quote-cta-click',
      element_type: 'button',
      page_path: '/future-quote',
      element_text: 'Get Started Today',
    });
    expect(mockSendQuoteCTAClickEvent).toHaveBeenCalledTimes(1);
  });

  it('should call tracking functions when button is clicked', async () => {
    const plan = { ...basePlan, quoteId: 'quote-123' };

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} lead={lead} plan={plan} />
    );

    const button = getByText(itemButtonText);

    fireEvent.click(button);

    expect(mockSegmentTrackClick).toHaveBeenCalledTimes(1);
    expect(mockSegmentTrackClick).toHaveBeenCalledWith({
      element_id: 'nme-quote-cta-click',
      element_type: 'button',
      page_path: '/future-quote',
      element_text: 'Get Started Today',
    });
    expect(mockSendQuoteCTAClickEvent).toHaveBeenCalledTimes(1);
  });

  it('should work with catalogItemId when no quoteId is present', async () => {
    const plan = { ...basePlan }; // No quoteId

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} lead={lead} plan={plan} />
    );

    const button = getByText(itemButtonText);

    fireEvent.click(button);

    expect(mockSegmentTrackClick).toHaveBeenCalledTimes(1);
    expect(mockSendQuoteCTAClickEvent).toHaveBeenCalledTimes(1);

    // Verify the href is constructed correctly
    const link = button.closest('a');
    expect(link?.href).toContain('/checkout?');
    expect(link?.href).toContain('catalogItemId=39cbb218-db09-4d25-9ddd-abfe909512de');
    expect(link?.href).toContain('lead_id=lead789');
  });

  it('should work without lead when no lead is provided', async () => {
    const plan = { ...basePlan, quoteId: 'quote-123' };

    const { getByText } = render(
      <MembershipPlanCarouselItem itemButtonText={itemButtonText} plan={plan} />
    );

    const button = getByText(itemButtonText);

    fireEvent.click(button);

    expect(mockSegmentTrackClick).toHaveBeenCalledTimes(1);
    expect(mockSendQuoteCTAClickEvent).toHaveBeenCalledTimes(1);

    // Verify the href is constructed correctly
    const link = button.closest('a');
    expect(link?.href).toContain('/checkout?');
    expect(link?.href).toContain('q=quote-123');
    expect(link?.href).not.toContain('lead_id=');
  });
});
