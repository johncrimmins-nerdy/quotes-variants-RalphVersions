'use client';

import type { SubjectConfig } from './subject-data';
import HeroDiagnosticMatchCompact from './hero-diagnostic-match-compact';
import CollegeLogosCompact from './college-logos-compact';
import QuickQuoteCta from './quick-quote-cta';

interface QuotesAtfV3PageProps {
  subject: SubjectConfig;
}

export default function QuotesAtfV3Page({ subject }: QuotesAtfV3PageProps) {
  return (
    <div className="flex min-h-[calc(100vh-120px)] flex-col">
      <HeroDiagnosticMatchCompact subject={subject} />
      <CollegeLogosCompact subject={subject} />
      <QuickQuoteCta subject={subject} />
    </div>
  );
}
