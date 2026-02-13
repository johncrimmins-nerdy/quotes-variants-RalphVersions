import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV1Page from '../components/quotes-scroll-v1-page';

export const metadata: Metadata = {
  title: 'ACT Prep Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with a top ACT tutor. 5+ avg point composite improvement. All 4 sections covered. Request your free quote today.',
};

export default function ACTQuotePage() {
  const subject = subjects.act;
  return <QuotesScrollV1Page subject={subject} />;
}
