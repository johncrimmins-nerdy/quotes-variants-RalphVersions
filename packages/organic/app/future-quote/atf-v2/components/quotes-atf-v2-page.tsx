'use client';

import type { SubjectConfig } from './subject-data';
import HeroExpertsPlatformCompact from './hero-experts-platform-compact';
import RiskBanner from './risk-banner';
import PhoneCta from './phone-cta';

interface QuotesAtfV2PageProps {
  subject: SubjectConfig;
}

export default function QuotesAtfV2Page({ subject }: QuotesAtfV2PageProps) {
  return (
    <div className="flex min-h-[calc(100vh-120px)] flex-col">
      <HeroExpertsPlatformCompact subject={subject} />
      <RiskBanner subject={subject} />
      <PhoneCta subject={subject} />
    </div>
  );
}
