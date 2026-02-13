import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV2Page from '../components/quotes-scroll-v2-page';

export const metadata: Metadata = {
  title: 'Chemistry Tutoring | Expert Platform | Varsity Tutors',
  description:
    'Connect with expert chemistry tutors and our diagnostic platform. 1.5+ avg GPA improvement. See how we compare. Get your free quote today.',
};

export default function ChemQuotePage() {
  const subject = subjects.chem;
  return <QuotesScrollV2Page subject={subject} />;
}
