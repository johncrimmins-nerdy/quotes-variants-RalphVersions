'use client';

import type { SubjectConfig } from './subject-data';
import { Check, ArrowRight, Star, RefreshCw } from 'lucide-react';

interface HeroExpertsPlatformProps {
  subject: SubjectConfig;
}

export default function HeroExpertsPlatform({ subject }: HeroExpertsPlatformProps) {
  return (
    <section className="py-[50px] px-5 md:px-[60px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center max-w-[1400px] mx-auto">
        {/* Content Side */}
        <div>
          <h1 className="text-[2.2rem] md:text-[3rem] font-black text-[#0f2744] leading-[1.15] mb-5">
            {subject.headline}{' '}
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              {subject.highlightText}
            </span>
          </h1>
          <p className="text-[1.15rem] text-[#64748b] mb-6 leading-[1.7]">
            {subject.subhead}
          </p>

          <ul className="mb-6 space-y-2">
            {subject.benefits.map((benefit, i) => (
              <li key={i} className="flex items-center gap-3 text-[#1e3a5f] font-medium">
                <Check className="h-6 w-6 flex-shrink-0 text-[#10b981]" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6 flex-wrap">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 bg-gradient-to-br from-[#10b981] to-[#059669] text-white px-8 py-4 rounded-xl font-bold text-[1.05rem] shadow-[0_6px_25px_rgba(16,185,129,0.35)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_35px_rgba(16,185,129,0.45)]"
            >
              {subject.ctaText}
              <ArrowRight className="h-5 w-5" />
            </a>
            <div className="flex items-center gap-2.5">
              <div className="flex gap-0.5 text-[#f59e0b]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-[18px] w-[18px] fill-current" />
                ))}
              </div>
              <span className="text-sm text-[#64748b]">
                <strong className="text-[#1e3a5f]">4.9/5</strong> from 11,500+ Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Visual Side - 3-Part Composition */}
        <div className="relative flex items-center justify-center min-h-[450px] lg:order-none order-first">
          <div className="relative w-full max-w-[520px] h-[420px] scale-[0.6] sm:scale-75 md:scale-90 lg:scale-100">
            {/* Platform Card (Background) */}
            <div className="absolute top-0 left-0 w-[280px] bg-white rounded-3xl p-7 shadow-[0_20px_60px_rgba(0,0,0,0.08)] z-[1]">
              <div className="text-xs font-semibold tracking-wide text-[#64748b] mb-2">
                {subject.name} Assessment
              </div>
              <div className="text-[4rem] font-black text-[#0f2744] leading-none mb-4">
                {subject.platformScore}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8] mb-5">
                {subject.platformScoreLabel}
              </div>
              <div className="bg-[#f8fafc] rounded-xl px-4 py-3 mb-[18px]">
                <div className="text-[11px] font-semibold text-[#64748b] mb-0.5">
                  {subject.platformBreakdown.label}
                </div>
                <div className="text-[1.6rem] font-extrabold text-[#1e3a5f]">
                  {subject.platformBreakdown.score}
                </div>
                <div className="text-[11px] text-[#94a3b8]">
                  {subject.platformBreakdown.detail}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {subject.statusSteps.map((step, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2.5 border px-3.5 py-2.5 rounded-full text-xs font-medium ${
                      i < 2
                        ? 'bg-white border-[#e5e7eb] text-[#64748b]'
                        : 'bg-gradient-to-br from-[#ecfdf5] to-[#d1fae5] border-transparent text-[#10b981]'
                    }`}
                  >
                    {i < 2 ? (
                      <Check className="h-[18px] w-[18px] text-[#10b981]" />
                    ) : (
                      <RefreshCw className="h-[18px] w-[18px] animate-spin" />
                    )}
                    {step}
                  </div>
                ))}
              </div>
            </div>

            {/* Student Photo Card (Foreground) */}
            <div className="absolute top-5 right-0 w-[280px] h-[360px] rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.12)] z-[2] bg-gradient-to-br from-[#7c3aed]/20 to-[#ec4899]/20">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#ec4899] flex items-center justify-center">
                    <span className="text-white text-3xl font-bold">{subject.student.name[0]}</span>
                  </div>
                  <div className="text-[#0f2744] font-bold text-lg mb-1">{subject.student.name}</div>
                  <div className="text-[#64748b] text-sm mb-3">Student Success Story</div>
                  <div className="bg-white/80 rounded-xl p-3">
                    <div className="text-[#10b981] font-bold text-xl">{subject.student.improvement}</div>
                    <div className="text-[#64748b] text-xs">{subject.student.scoreBefore} → {subject.student.scoreAfter}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tutor Badge (Floating) */}
            <div className="absolute bottom-[30px] left-5 bg-white rounded-2xl px-5 py-4 shadow-[0_15px_40px_rgba(0,0,0,0.12)] flex items-center gap-3.5 z-[3]">
              <div className="w-14 h-14 rounded-full overflow-hidden border-[3px] border-[#10b981] bg-gradient-to-br from-[#1e3a5f] to-[#7c3aed] flex items-center justify-center">
                <span className="text-white text-xl font-bold">{subject.tutor.name[0]}</span>
              </div>
              <div className="flex flex-col gap-px">
                <div className="text-[9px] font-semibold uppercase tracking-wide text-[#10b981]">
                  Your Expert Tutor
                </div>
                <div className="text-sm font-bold text-[#1e3a5f]">{subject.tutor.name}</div>
                <div className="text-[11px] text-[#64748b]">{subject.tutor.school}</div>
              </div>
              <div className="flex items-center gap-1 bg-gradient-to-br from-[#ecfdf5] to-[#d1fae5] px-2.5 py-1.5 rounded-full text-[13px] font-bold text-[#059669]">
                <Check className="h-3.5 w-3.5" />
                {subject.tutor.stat}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
