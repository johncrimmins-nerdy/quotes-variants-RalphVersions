import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV2Page from '../components/quotes-atf-v2-page';

export const metadata: Metadata = {
  title: 'Chemistry Tutoring | Book Your Free Strategy Call | Varsity Tutors',
  description:
    'Connect with expert chemistry tutors who make complex concepts click. AP, Honors & General Chemistry. Book your free strategy call.',
};

export default function ChemQuotePage() {
  const subject = subjects.chem;
  return <QuotesAtfV2Page subject={subject} />;
}
