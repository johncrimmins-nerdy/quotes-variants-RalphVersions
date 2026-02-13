import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV3Page from '../components/quotes-atf-v3-page';

export const metadata: Metadata = {
  title: 'Reading Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with a certified reading specialist. Assessment identifies reading level gaps. Comprehension & vocabulary improvement. Get your free quote in 60 seconds.',
};

export default function ReadingQuotePage() {
  const subject = subjects.reading;
  return <QuotesAtfV3Page subject={subject} />;
}
