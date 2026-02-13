'use client';

import type { SubjectConfig } from './subject-data';
import HeroMatchCardsCompact from './hero-match-cards-compact';
import GuaranteeBadges from './guarantee-badges';
import InlineQuoteForm from './inline-quote-form';

interface QuotesAtfV1PageProps {
  subject: SubjectConfig;
}

export default function QuotesAtfV1Page({ subject }: QuotesAtfV1PageProps) {
  return (
    <div className="flex min-h-[calc(100vh-120px)] flex-col">
      <HeroMatchCardsCompact subject={subject} />
      <GuaranteeBadges subject={subject} />
      <InlineQuoteForm subject={subject} />
    </div>
  );
}
