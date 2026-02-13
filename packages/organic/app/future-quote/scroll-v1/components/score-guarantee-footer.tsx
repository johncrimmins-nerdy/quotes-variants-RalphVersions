'use client';

import { Shield, ArrowRight, Star, CheckCircle } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface ScoreGuaranteeFooterProps {
  subject: SubjectConfig;
}

export default function ScoreGuaranteeFooter({ subject }: ScoreGuaranteeFooterProps) {
  return (
    <section className="bg-gradient-to-br from-[#0f2744] to-[#1e3a5f] px-5 py-16 md:px-[60px]">
      <div className="mx-auto max-w-[900px] text-center">
        {/* Shield Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] shadow-[0_8px_30px_rgba(16,185,129,0.4)]">
          <Shield className="h-8 w-8 text-white" />
        </div>

        {/* Guarantee Title */}
        <h2 className="mb-4 text-[2rem] font-extrabold text-white md:text-[2.5rem]">
          {subject.guarantee}
        </h2>
        <p className="mx-auto mb-8 max-w-[600px] text-lg text-[#94a3b8]">
          {subject.guaranteeDetail}
        </p>

        {/* Trust Points */}
        <div className="mx-auto mb-10 flex max-w-[700px] flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-[#10b981]" />
            <span className="text-sm font-medium text-white">No-Risk Trial</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-[#10b981]" />
            <span className="text-sm font-medium text-white">Free Tutor Switch</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-[#10b981]" />
            <span className="text-sm font-medium text-white">Money-Back Guarantee</span>
          </div>
        </div>

        {/* CTA */}
        <a
          href="#quote"
          id="quote"
          className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-[#10b981] to-[#059669] px-10 py-4 text-lg font-bold text-white shadow-[0_6px_25px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-[3px] hover:shadow-[0_10px_35px_rgba(16,185,129,0.45)]"
        >
          {subject.ctaText}
          <ArrowRight className="h-5 w-5" />
        </a>

        {/* Rating */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="flex gap-[2px] text-[#f59e0b]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span className="text-sm text-[#94a3b8]">
            Rated <strong className="text-white">4.9/5</strong> by 11,500+ families
          </span>
        </div>
      </div>
    </section>
  );
}
