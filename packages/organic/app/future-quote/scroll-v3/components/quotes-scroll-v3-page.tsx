'use client';

import type { SubjectConfig } from './subject-data';
import HeroDiagnosticMatch from './hero-diagnostic-match';
import SocialProofBar from './social-proof-bar';
import ProcessSteps from './process-steps';
import TestimonialsGrid from './testimonials-grid';
import ParentFaq from './parent-faq';
import PerfectMatchFooter from './perfect-match-footer';

interface QuotesScrollV3PageProps {
  subject: SubjectConfig;
}

export default function QuotesScrollV3Page({ subject }: QuotesScrollV3PageProps) {
  return (
    <div className="min-h-screen bg-white">
      <HeroDiagnosticMatch subject={subject} />
      <SocialProofBar subject={subject} />
      <ProcessSteps subject={subject} />
      <TestimonialsGrid subject={subject} />
      <ParentFaq subject={subject} />
      <PerfectMatchFooter subject={subject} />
    </div>
  );
}
