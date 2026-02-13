import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV1Page from '../components/quotes-atf-v1-page';

export const metadata: Metadata = {
  title: 'Calculus Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Master calculus with expert tutors who make derivatives, integrals, and theorems make sense. Get your free quote today.',
};

export default function CalcQuotePage() {
  const subject = subjects.calc;
  return <QuotesAtfV1Page subject={subject} />;
}
