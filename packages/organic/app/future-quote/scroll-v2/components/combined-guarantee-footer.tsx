'use client';

import type { SubjectConfig } from './subject-data';
import { Shield, RefreshCw, DollarSign, ArrowRight, Star } from 'lucide-react';

interface CombinedGuaranteeFooterProps {
  subject: SubjectConfig;
}

export default function CombinedGuaranteeFooter({ subject }: CombinedGuaranteeFooterProps) {
  return (
    <section className="bg-gradient-to-br from-[#0f2744] to-[#1e3a5f] py-16 md:py-20 px-5 md:px-[60px]">
      <div className="max-w-[1100px] mx-auto text-center">
        {/* Guarantees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur transition-all duration-300 hover:-translate-y-[3px] hover:bg-white/10">
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center">
              <Shield className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">{subject.guarantee}</h3>
            <p className="text-[#94a3b8] text-sm leading-relaxed">
              {subject.guaranteeDetail}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur transition-all duration-300 hover:-translate-y-[3px] hover:bg-white/10">
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a78bfa] flex items-center justify-center">
              <RefreshCw className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Perfect Tutor Match</h3>
            <p className="text-[#94a3b8] text-sm leading-relaxed">
              Not happy with your tutor? We&apos;ll switch you to a new expert at no charge. Most families love their first match.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur transition-all duration-300 hover:-translate-y-[3px] hover:bg-white/10">
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#f59e0b] to-[#d97706] flex items-center justify-center">
              <DollarSign className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Money-Back Guarantee</h3>
            <p className="text-[#94a3b8] text-sm leading-relaxed">
              If you&apos;re not completely satisfied with your experience, we&apos;ll refund your investment. No questions asked.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <h2 className="text-[1.6rem] md:text-[2rem] font-black text-white leading-tight mb-4">
          {subject.name} Results Start With a{' '}
          <span className="bg-gradient-to-r from-[#10b981] to-[#34d399] bg-clip-text text-transparent">
            Free Quote
          </span>
        </h2>
        <p className="text-[#94a3b8] text-lg mb-8 max-w-xl mx-auto">
          Spots fill quickly. Most families book within 24 hours of their first conversation.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-2.5 bg-gradient-to-br from-[#10b981] to-[#059669] text-white px-10 py-4 rounded-xl font-bold text-lg shadow-[0_8px_30px_rgba(16,185,129,0.4)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_12px_40px_rgba(16,185,129,0.5)]"
        >
          {subject.ctaText}
          <ArrowRight className="h-5 w-5" />
        </a>
        <div className="flex items-center justify-center gap-2.5 mt-6">
          <div className="flex gap-0.5 text-[#f59e0b]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span className="text-sm text-[#94a3b8]">
            <strong className="text-white">4.9/5</strong> from 11,500+ reviews
          </span>
        </div>
      </div>
    </section>
  );
}
