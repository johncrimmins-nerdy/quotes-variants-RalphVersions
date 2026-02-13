import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV1Page from '../components/quotes-atf-v1-page';

export const metadata: Metadata = {
  title: 'Chemistry Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Connect with expert chemistry tutors who make complex concepts click. AP, Honors & General Chemistry. Get your free quote.',
};

export default function ChemQuotePage() {
  const subject = subjects.chem;
  return <QuotesAtfV1Page subject={subject} />;
}
