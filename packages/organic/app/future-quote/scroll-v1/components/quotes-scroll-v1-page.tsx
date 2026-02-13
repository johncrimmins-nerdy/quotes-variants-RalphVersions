'use client';

import type { SubjectConfig } from './subject-data';
import HeroMatchCards from './hero-match-cards';
import CollegeLogosStrip from './college-logos-strip';
import TutorShowcase from './tutor-showcase';
import HowItWorks from './how-it-works';
import FaqAccordion from './faq-accordion';
import ScoreGuaranteeFooter from './score-guarantee-footer';

interface QuotesScrollV1PageProps {
  subject: SubjectConfig;
}

export default function QuotesScrollV1Page({ subject }: QuotesScrollV1PageProps) {
  return (
    <div className="min-h-screen bg-white">
      <HeroMatchCards subject={subject} />
      <CollegeLogosStrip />
      <TutorShowcase subject={subject} />
      <HowItWorks subject={subject} />
      <FaqAccordion subject={subject} />
      <ScoreGuaranteeFooter subject={subject} />
    </div>
  );
}
