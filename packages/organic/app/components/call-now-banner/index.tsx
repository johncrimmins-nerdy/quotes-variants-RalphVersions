import Banner from '@nrdy-marketing-engine/call-now-banner/src/call-now-banner';
import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import {
  INTL_PHONE_NUMBERS,
  LOCALE_TO_PHONE_NUMBER,
} from '@nrdy-marketing-engine/organic/app/helpers/i18n';
import { cookies, headers } from 'next/headers';
import nmePageFetch from '../../nme-page-fetch';
import StickyPhoneNumber from '../sticky-phone-number';

export default async function CallNowBanner({
  phoneNumber = cookies().get('sticky_phone_number_')?.value,
  getStartedText = 'Get Started',
}: {
  getStartedText?: string;
  phoneNumber?: string;
} = {}) {
  const page = new NspDataWrapper(await nmePageFetch());
  const hasLeadform = !!page.page?.leadForm;
  const intlLocale = headers().get('x-nme-route-intl');
  let multiSourcePhoneNumber = LOCALE_TO_PHONE_NUMBER[intlLocale] || phoneNumber;

  if (!LOCALE_TO_PHONE_NUMBER[intlLocale] && INTL_PHONE_NUMBERS.includes(phoneNumber)) {
    // current page is not intl but cookie is intl, reset to default
    multiSourcePhoneNumber = '8888880446';
  }

  return (
    <>
      <StickyPhoneNumber intlPrefix={intlLocale} phoneNumber={phoneNumber} />
      <Banner
        getStartedText={hasLeadform ? getStartedText : ''}
        phoneNumber={multiSourcePhoneNumber}
      />
    </>
  );
}
