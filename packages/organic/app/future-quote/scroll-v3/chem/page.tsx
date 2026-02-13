import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV3Page from '../components/quotes-scroll-v3-page';

export const metadata: Metadata = {
  title: 'Chemistry Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Connect with expert chemistry tutors who make it click. AP, Honors & General Chemistry. 1.5+ avg GPA improvement. Request your free quote.',
};

export default function ChemQuotePage() {
  const subject = subjects.chem;
  return <QuotesScrollV3Page subject={subject} />;
}
