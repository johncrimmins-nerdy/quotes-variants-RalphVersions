import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV3Page from '../components/quotes-atf-v3-page';

export const metadata: Metadata = {
  title: 'SAT Prep Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with a top 1% SAT expert tutor. AI-powered diagnostic finds your gaps. 200+ avg point improvement. Get your free quote in 60 seconds.',
};

export default function SATQuotePage() {
  const subject = subjects.sat;
  return <QuotesAtfV3Page subject={subject} />;
}
