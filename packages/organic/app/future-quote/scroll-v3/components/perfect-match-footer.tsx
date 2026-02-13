'use client';

import { Shield, ArrowRight, Star, UserCheck, RefreshCw, Heart } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface PerfectMatchFooterProps {
  subject: SubjectConfig;
}

export default function PerfectMatchFooter({ subject }: PerfectMatchFooterProps) {
  const trustPoints = [
    { icon: UserCheck, text: 'Hand-Picked Expert Match' },
    { icon: RefreshCw, text: 'Free Tutor Switch Anytime' },
    { icon: Heart, text: '94% Love Their First Match' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0f2744] via-[#1e3a5f] to-[#0f2744] px-5 py-16 md:px-[60px] md:py-20">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c3aed] opacity-[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-[800px] text-center">
        {/* Shield icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#ec4899] shadow-[0_8px_30px_rgba(124,58,237,0.3)]">
          <Shield className="h-8 w-8 text-white" />
        </div>

        <h2 className="mb-3 text-[2rem] font-black text-white md:text-[2.5rem]">
          {subject.guarantee}
        </h2>
        <p className="mx-auto mb-8 max-w-[550px] text-[1.05rem] leading-relaxed text-[#94a3b8]">
          {subject.guaranteeDetail}
        </p>

        {/* Trust points */}
        <div className="mb-10 flex flex-col items-center justify-center gap-4 md:flex-row md:gap-8">
          {trustPoints.map((point, i) => (
            <div key={i} className="flex items-center gap-2">
              <point.icon className="h-5 w-5 text-[#10b981]" />
              <span className="text-sm font-semibold text-white">{point.text}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#quote"
          className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-[#10b981] to-[#059669] px-8 py-4 text-lg font-bold text-white shadow-[0_6px_25px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-[3px] hover:shadow-[0_10px_35px_rgba(16,185,129,0.45)]"
        >
          {subject.ctaText}
          <ArrowRight className="h-5 w-5" />
        </a>

        {/* Rating */}
        <div className="mt-5 flex items-center justify-center gap-2">
          <div className="flex gap-[2px] text-[#f59e0b]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span className="text-sm text-[#94a3b8]">
            <strong className="text-white">4.9/5</strong> from 11,500+ Reviews
          </span>
        </div>
      </div>
    </section>
  );
}
