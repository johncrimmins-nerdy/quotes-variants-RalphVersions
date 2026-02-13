import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV3Page from '../components/quotes-scroll-v3-page';

export const metadata: Metadata = {
  title: 'Reading Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Build reading skills that last a lifetime. Certified reading specialists. 2+ grade level improvement. Request your free quote today.',
};

export default function ReadingQuotePage() {
  const subject = subjects.reading;
  return <QuotesScrollV3Page subject={subject} />;
}
