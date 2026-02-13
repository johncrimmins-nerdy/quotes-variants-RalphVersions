import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV1Page from '../components/quotes-scroll-v1-page';

export const metadata: Metadata = {
  title: 'Reading Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Build reading skills that last a lifetime. 2+ grade level improvement. Certified reading specialists. Request your free quote today.',
};

export default function ReadingQuotePage() {
  const subject = subjects.reading;
  return <QuotesScrollV1Page subject={subject} />;
}
