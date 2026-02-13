import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV3Page from '../components/quotes-atf-v3-page';

export const metadata: Metadata = {
  title: 'Calculus Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with an expert calculus tutor. Diagnostic finds gaps in derivatives, integrals & more. AP Calc AB & BC. Get your free quote in 60 seconds.',
};

export default function CalculusQuotePage() {
  const subject = subjects.calc;
  return <QuotesAtfV3Page subject={subject} />;
}
