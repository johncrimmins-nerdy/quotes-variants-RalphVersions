import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV1Page from '../components/quotes-atf-v1-page';

export const metadata: Metadata = {
  title: 'Reading Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Build lasting reading skills with certified reading specialists. Comprehension, vocabulary & critical analysis. Get your free quote.',
};

export default function ReadingQuotePage() {
  const subject = subjects.reading;
  return <QuotesAtfV1Page subject={subject} />;
}
