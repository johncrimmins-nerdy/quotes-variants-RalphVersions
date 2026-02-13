import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV1Page from '../components/quotes-scroll-v1-page';

export const metadata: Metadata = {
  title: 'Chemistry Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Expert chemistry tutors who make it click. 1.5+ avg GPA improvement. AP Chemistry, Honors & General. Request your free quote today.',
};

export default function ChemistryQuotePage() {
  const subject = subjects.chem;
  return <QuotesScrollV1Page subject={subject} />;
}
