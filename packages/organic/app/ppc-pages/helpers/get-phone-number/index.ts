import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import { LocaleDirectoryResult } from '@nrdy-marketing-engine/organic/app/types/locale-directory-result';
import { cookies, headers } from 'next/headers';

interface GetPhoneNumberProps {
  localeData: LocaleDirectoryResult;
  nspData: NspDataWrapper;
}

const defaultPhoneNumbers: Record<string, string> = {
  en: '8888880446',
  'en-ca': '16479522150',
  'en-gb': '+442033229665',
};

export default function getPhoneNumber({ localeData, nspData }: GetPhoneNumberProps) {
  const { phoneNumber: datoPhoneNumber } = nspData.page;
  const { ppc_phone_number: localePpcPhoneNumber, phone_number: localePhoneNumber } = localeData;
  const stickyPhoneNumber = cookies().get('sticky_phone_number_')?.value;
  const folder = headers().get('x-nme-route-folder');
  const defaultPhoneNumber = defaultPhoneNumbers[folder] || defaultPhoneNumbers.en;

  return `${
    datoPhoneNumber ||
    localePpcPhoneNumber ||
    stickyPhoneNumber ||
    localePhoneNumber ||
    defaultPhoneNumber
  }`;
}
