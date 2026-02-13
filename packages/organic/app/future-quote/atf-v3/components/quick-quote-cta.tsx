'use client';

import { ArrowRight, Clock, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface QuickQuoteCtaProps {
  subject: SubjectConfig;
}

export default function QuickQuoteCta({ subject }: QuickQuoteCtaProps) {
  return (
    <section className="bg-gradient-to-br from-[#0f2744] to-[#1e3a5f] px-4 py-5 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        {/* Headline */}
        <div className="mb-1 flex items-center justify-center gap-2">
          <Clock className="h-4 w-4 text-[#f59e0b]" />
          <h2 className="text-lg font-black text-white sm:text-xl">
            {subject.quickQuoteCta.headline}
          </h2>
        </div>

        <p className="mb-3 text-xs text-[#94a3b8] sm:text-sm">
          {subject.quickQuoteCta.subtext}
        </p>

        {/* CTA Button */}
        <button
          type="button"
          className="group mb-3 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#10b981] to-[#059669] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/40 sm:px-8 sm:py-3.5 sm:text-base"
        >
          {subject.quickQuoteCta.buttonText}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>

        {/* Urgency text */}
        <p className="mb-3 text-[11px] font-semibold text-[#f59e0b]">
          {subject.quickQuoteCta.urgencyText}
        </p>

        {/* Trust row */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-[#94a3b8] sm:gap-4 sm:text-xs">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 text-[#10b981]" />
            No credit card required
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3 text-[#f59e0b]" />
            4.9/5 from 11,500+ reviews
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="h-3 w-3 text-[#a78bfa]" />
            Live chat available
          </span>
        </div>
      </div>
    </section>
  );
}
