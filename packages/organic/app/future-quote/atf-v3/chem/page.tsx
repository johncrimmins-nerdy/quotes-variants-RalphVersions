import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV3Page from '../components/quotes-atf-v3-page';

export const metadata: Metadata = {
  title: 'Chemistry Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with an expert chemistry tutor. Diagnostic assessment finds your gaps. AP, Honors & General Chemistry. Get your free quote in 60 seconds.',
};

export default function ChemistryQuotePage() {
  const subject = subjects.chem;
  return <QuotesAtfV3Page subject={subject} />;
}
