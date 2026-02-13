import { CmsResult } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import CookieSetter from '../components/cookie-setter';

const AbTestCookieSetter = ({ nspData }: { nspData: CmsResult }) => {
  const { abTestMetaData } = nspData;

  const shouldSetCookies =
    abTestMetaData && abTestMetaData.abTestCookies && abTestMetaData.abTestCookies.length > 0;

  return shouldSetCookies ? (
    <>
      {abTestMetaData.abTestCookies.map((cookie, index) => (
        <CookieSetter {...cookie} key={index} />
      ))}
    </>
  ) : null;
};

export default AbTestCookieSetter;
