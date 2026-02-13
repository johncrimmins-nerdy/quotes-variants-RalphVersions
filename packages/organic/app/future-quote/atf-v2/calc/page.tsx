import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV2Page from '../components/quotes-atf-v2-page';

export const metadata: Metadata = {
  title: 'Calculus Tutoring | Book Your Free Strategy Call | Varsity Tutors',
  description:
    'Master calculus with expert tutors. AP Calculus AB, BC & college-level coverage. Book your free strategy call today.',
};

export default function CalcQuotePage() {
  const subject = subjects.calc;
  return <QuotesAtfV2Page subject={subject} />;
}
