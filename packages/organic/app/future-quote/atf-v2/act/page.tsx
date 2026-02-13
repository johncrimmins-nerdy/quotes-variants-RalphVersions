import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV2Page from '../components/quotes-atf-v2-page';

export const metadata: Metadata = {
  title: 'ACT Prep Tutoring | Book Your Free Strategy Call | Varsity Tutors',
  description:
    'Elite ACT specialists who boost scores across all 4 sections. 5+ avg point improvement. Book your free strategy call today.',
};

export default function ACTQuotePage() {
  const subject = subjects.act;
  return <QuotesAtfV2Page subject={subject} />;
}
