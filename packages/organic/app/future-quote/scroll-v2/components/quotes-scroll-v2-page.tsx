'use client';

import type { SubjectConfig } from './subject-data';
import HeroExpertsPlatform from './hero-experts-platform';
import StatsBar from './stats-bar';
import Differentiator from './differentiator';
import ComparisonTable from './comparison-table';
import ResultsGallery from './results-gallery';
import ValueFaq from './value-faq';
import CombinedGuaranteeFooter from './combined-guarantee-footer';

interface QuotesScrollV2PageProps {
  subject: SubjectConfig;
}

export default function QuotesScrollV2Page({ subject }: QuotesScrollV2PageProps) {
  return (
    <div className="min-h-screen bg-white">
      <HeroExpertsPlatform subject={subject} />
      <StatsBar subject={subject} />
      <Differentiator subject={subject} />
      <ComparisonTable subject={subject} />
      <ResultsGallery subject={subject} />
      <ValueFaq subject={subject} />
      <CombinedGuaranteeFooter subject={subject} />
    </div>
  );
}
