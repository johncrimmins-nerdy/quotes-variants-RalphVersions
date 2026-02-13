import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV2Page from '../components/quotes-atf-v2-page';

export const metadata: Metadata = {
  title: 'Reading Tutoring | Book Your Free Strategy Call | Varsity Tutors',
  description:
    'Build reading skills that last a lifetime. Certified reading specialists for comprehension, vocabulary & critical analysis. Book your free call.',
};

export default function ReadingQuotePage() {
  const subject = subjects.reading;
  return <QuotesAtfV2Page subject={subject} />;
}
