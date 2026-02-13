import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV1Page from '../components/quotes-scroll-v1-page';

export const metadata: Metadata = {
  title: 'Calculus Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Master calculus with a tutor who gets it. 1.5+ avg GPA improvement. AP Calculus AB & BC. Request your free quote today.',
};

export default function CalculusQuotePage() {
  const subject = subjects.calc;
  return <QuotesScrollV1Page subject={subject} />;
}
