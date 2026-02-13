import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV1Page from '../components/quotes-scroll-v1-page';

export const metadata: Metadata = {
  title: 'SAT Prep Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with a top 1% SAT expert tutor. 200+ avg point improvement. Guaranteed results. Request your free quote today.',
};

export default function SATQuotePage() {
  const subject = subjects.sat;
  return <QuotesScrollV1Page subject={subject} />;
}
