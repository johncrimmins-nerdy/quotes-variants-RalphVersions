import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV2Page from '../components/quotes-scroll-v2-page';

export const metadata: Metadata = {
  title: 'SAT Prep Tutoring | Expert Platform | Varsity Tutors',
  description:
    'Access the world\'s top SAT experts and our powerful platform. 200+ avg point improvement. See how we compare. Get your free quote today.',
};

export default function SATQuotePage() {
  const subject = subjects.sat;
  return <QuotesScrollV2Page subject={subject} />;
}
