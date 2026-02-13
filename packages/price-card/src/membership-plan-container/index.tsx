import { Lead } from '@nrdy-marketing-engine/cart/@types/me';
import { StructuredText, StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import { trackMetaQuoteViewed } from '@nrdy-marketing-engine/tracking/src/experiment/meta-pixel';
import {
  sendQuotePageViewEvent,
  setQuoteExperimentSession,
} from '@nrdy-marketing-engine/tracking/src/experiment/quote-experiment';
import { segmentPageView } from '@nrdy-marketing-engine/tracking/src/trackers/segment-tracker';
import { useEffect } from 'react';
import useStoreLeadId from '../hooks/use-store-lead-id';
import { Collateral, MembershipPlan } from '../types';
import MembershipPlanCarousel from './membership-plan-carousel';
import MembershipPlanCollateral from './membership-plan-collateral';
import MembershipHeading from './membership-plan-heading';
import SaveMembershipPlans from './save-membership-plans';

interface MembershipPlanContainerProps {
  collateral?: Collateral;
  dynamicHeading?: boolean;
  footer: StructuredTextContent;
  heading: StructuredTextContent;
  itemButtonText: string;
  lead?: Lead;
  plans: MembershipPlan[];
  quotes?: MembershipPlan[];
}

function MembershipPlanContainer({
  plans,
  footer,
  itemButtonText,
  quotes = [],
  lead,
  heading,
  dynamicHeading,
  collateral,
}: MembershipPlanContainerProps) {
  const options = !quotes.length ? plans : quotes;
  const leadUuid = lead?.uuid ?? '';
  useStoreLeadId({ leadId: leadUuid });

  const trackQuoteExperiment = async () => {
    await sendQuotePageViewEvent();

    // Meta Pixel QuoteViewed with hashed user data for advanced matching
    await trackMetaQuoteViewed({
      additionalData: { lead_uuid: leadUuid },
      userData: {
        email: lead?.email,
        firstName: lead?.first_name,
        lastName: lead?.last_name,
      },
    });
  };

  useEffect(() => {
    setQuoteExperimentSession();
    trackQuoteExperiment();
    segmentPageView();
  }, []);

  return (
    <>
      <SaveMembershipPlans plans={options} />
      <div className="relative">
        <MembershipPlanCarousel
          header={
            dynamicHeading ? (
              <MembershipHeading
                lead={lead}
                students={lead?.students.every((s) => s?.first_name) ? lead?.students : []}
              />
            ) : (
              <StructuredText content={heading} />
            )
          }
          itemButtonText={itemButtonText}
          items={options}
          lead={lead}
          withCollateral={!!collateral}
        />
        {collateral && (
          <MembershipPlanCollateral collateral={collateral} lead={lead} quotes={quotes} />
        )}
      </div>
      {footer && <StructuredText className="mt-8 text-center" content={footer} />}
    </>
  );
}

export default MembershipPlanContainer;
