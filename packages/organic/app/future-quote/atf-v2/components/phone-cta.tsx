'use client';

import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface PhoneCtaProps {
  subject: SubjectConfig;
}

export default function PhoneCta({ subject }: PhoneCtaProps) {
  return (
    <section className="bg-gradient-to-br from-[#1e3a5f] via-[#1e3a5f] to-[#0f2744] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto max-w-[1200px] text-center">
        <h2 className="mb-2 text-lg font-black text-white md:text-xl">
          {subject.phoneCta.headline}
        </h2>
        <p className="mx-auto mb-4 max-w-[500px] text-xs leading-relaxed text-[#94a3b8] md:text-sm">
          {subject.phoneCta.subtext}
        </p>

        <a
          href={subject.phoneCta.phoneNumber}
          className="group mb-3 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] px-8 py-4 font-bold text-white shadow-[0_8px_30px_rgba(124,58,237,0.4)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(124,58,237,0.5)]"
        >
          <Phone className="h-5 w-5" />
          <span className="text-base md:text-lg">
            {subject.phoneCta.phoneDisplay}
          </span>
          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
        </a>

        <div className="flex items-center justify-center gap-4 text-[10px] text-[#94a3b8] md:text-xs">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" />
            No commitment required
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" />
            Free 15-minute consultation
          </span>
        </div>
      </div>
    </section>
  );
}
