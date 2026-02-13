import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV2Page from '../components/quotes-scroll-v2-page';

export const metadata: Metadata = {
  title: 'Calculus Tutoring | Expert Platform | Varsity Tutors',
  description:
    'Master calculus with expert tutors and our diagnostic platform. 1.5+ avg GPA improvement. See how we compare. Get your free quote today.',
};

export default function CalcQuotePage() {
  const subject = subjects.calc;
  return <QuotesScrollV2Page subject={subject} />;
}
