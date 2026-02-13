import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV3Page from '../components/quotes-scroll-v3-page';

export const metadata: Metadata = {
  title: 'Calculus Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Master calculus with expert tutors. AP Calc AB, BC & college-level. 1.5+ avg GPA improvement. Request your free quote today.',
};

export default function CalcQuotePage() {
  const subject = subjects.calc;
  return <QuotesScrollV3Page subject={subject} />;
}
