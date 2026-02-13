import * as styles from './index.css';

import PhoneCall from '@nrdy-marketing-engine/components/svg/phone-call-adaptive.svg?svgr';
import Interpolation from '@nrdy-marketing-engine/interpolation/src/interpolation';
import { PhoneNumber } from '@nrdy-marketing-engine/phone-number';
import ReactMarkdown from 'react-markdown';
import { CtaBannerProps } from '../@types/schema';
import CTAButton from './cta-button';

export default function CTABanner({
  text,
  action,
  target,
  href,
  interpolation = new Interpolation(),
  phoneNumber,
  ctaText,
  themeVersion = true,
}: CtaBannerProps) {
  const sectionVariant = themeVersion ? styles.section.v1 : styles.section.v2;
  const svgVariant = themeVersion ? styles.svgV1 : styles.svgV2;

  return (
    <section className={sectionVariant}>
      <div className={styles.content}>
        {phoneNumber ? <PhoneCall className={svgVariant} /> : null}
        {text && <ReactMarkdown>{interpolation.parse(text)}</ReactMarkdown>}
        {phoneNumber ? (
          <a href={`tel:+1${phoneNumber.replace(/\D/g, '')}`}>
            <PhoneNumber phoneNumber={phoneNumber.toString()} />
          </a>
        ) : null}
      </div>
      {ctaText && (
        <CTAButton
          action={action}
          ctaText={interpolation.parse(ctaText)}
          href={interpolation.parse(href)}
          target={target}
          themeVersion={themeVersion}
        />
      )}
    </section>
  );
}
