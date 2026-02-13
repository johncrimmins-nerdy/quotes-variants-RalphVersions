import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV2Page from '../components/quotes-atf-v2-page';

export const metadata: Metadata = {
  title: 'SAT Prep Tutoring | Book Your Free Strategy Call | Varsity Tutors',
  description:
    'Get matched with a top 1% SAT expert tutor. 200+ avg point improvement. Guaranteed results. Book your free strategy call today.',
};

export default function SATQuotePage() {
  const subject = subjects.sat;
  return <QuotesAtfV2Page subject={subject} />;
}
