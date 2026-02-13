import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesAtfV1Page from '../components/quotes-atf-v1-page';

export const metadata: Metadata = {
  title: 'ACT Prep Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with an elite ACT specialist tutor. 5+ avg point improvement across all 4 sections. Request your free quote today.',
};

export default function ACTQuotePage() {
  const subject = subjects.act;
  return <QuotesAtfV1Page subject={subject} />;
}
