import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV3Page from '../components/quotes-atf-v3-page';

export const metadata: Metadata = {
  title: 'ACT Prep Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with a top 1% ACT expert tutor. Diagnostic assessment across all 4 sections. 5+ avg point improvement. Get your free quote in 60 seconds.',
};

export default function ACTQuotePage() {
  const subject = subjects.act;
  return <QuotesAtfV3Page subject={subject} />;
}
