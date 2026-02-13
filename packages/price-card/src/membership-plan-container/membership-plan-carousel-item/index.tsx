import { Lead } from '@nrdy-marketing-engine/cart/@types/me';
import { sendQuoteCTAClickEvent } from '@nrdy-marketing-engine/tracking/src/experiment/quote-experiment';
import { segmentTrackClick } from '@nrdy-marketing-engine/tracking/src/trackers/segment-tracker';
import PriceCardCarouselItem from '../../price-card-carousel-item';
import { MembershipPlan } from '../../types';

interface CarouselItemProps {
  itemButtonText: string;
  lead?: Lead;
  plan: MembershipPlan;
}

const MembershipPlanCarouselItem = ({ itemButtonText, plan, lead }: CarouselItemProps) => {
  const leadUuid = lead?.uuid ?? '';

  function buildCheckoutUrl(quoteId: string, leadId: string, catalogItemId: string): string {
    const params = new URLSearchParams();
    const baseUrl = '/checkout';

    if (quoteId) {
      params.set('q', quoteId);
    }
    if (leadId) {
      params.set('lead_id', leadId);
    }
    // Only add catalogItemId if there's no quote info
    if (catalogItemId && !quoteId) {
      params.set('catalogItemId', catalogItemId);
    }

    return `${baseUrl}?${params.toString()}`;
  }

  const url = buildCheckoutUrl(plan.quoteId, leadUuid, plan.itemCatalogId);

  return (
    <PriceCardCarouselItem
      {...plan}
      buttonText={itemButtonText}
      href={url}
      key={plan.itemCatalogId}
      onSelect={() => {
        segmentTrackClick({
          element_id: 'nme-quote-cta-click',
          element_type: 'button',
          page_path: '/future-quote',
          element_text: 'Get Started Today',
        });
        sendQuoteCTAClickEvent();
      }}
    />
  );
};

export default MembershipPlanCarouselItem;
