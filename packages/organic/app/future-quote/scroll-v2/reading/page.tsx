import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV2Page from '../components/quotes-scroll-v2-page';

export const metadata: Metadata = {
  title: 'Reading Tutoring | Expert Tools | Varsity Tutors',
  description:
    'Build reading skills with certified specialists and our diagnostic tools. 2+ grade level improvement. See how we compare. Get your free quote today.',
};

export default function ReadingQuotePage() {
  const subject = subjects.reading;
  return <QuotesScrollV2Page subject={subject} />;
}
