'use client';

import { Check, Star, RefreshCw } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface HeroExpertsPlatformCompactProps {
  subject: SubjectConfig;
}

export default function HeroExpertsPlatformCompact({
  subject,
}: HeroExpertsPlatformCompactProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f8fafc] to-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-4 px-4 py-4 md:grid-cols-[1fr_auto] md:gap-6 md:px-8 md:py-5">
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="mb-2 text-xl font-black leading-tight text-[#0f2744] md:text-[1.75rem]">
            {subject.headline}{' '}
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              {subject.highlightText}
            </span>
          </h1>
          <p className="mb-3 text-sm leading-relaxed text-[#64748b] md:text-[0.95rem]">
            {subject.subhead}
          </p>

          <ul className="mb-3 inline-block space-y-1 text-left">
            {subject.benefits.map((benefit, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-xs font-medium text-[#1e3a5f] md:text-sm"
              >
                <Check className="h-4 w-4 flex-shrink-0 text-[#10b981]" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-center gap-3 md:justify-start">
            <div className="flex gap-[2px] text-[#f59e0b]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs text-[#64748b]">
              <strong className="text-[#1e3a5f]">4.9/5</strong> from 11,500+
              Reviews
            </span>
          </div>
        </div>

        {/* Right Visual - Compact Platform Card */}
        <div className="hidden md:flex items-center justify-center">
          <div className="relative w-[240px]">
            {/* Assessment Card */}
            <div className="rounded-2xl bg-white p-4 shadow-[0_12px_35px_rgba(0,0,0,0.1)]">
              <div className="mb-1 text-[9px] font-semibold uppercase tracking-wide text-[#64748b]">
                {subject.name} Assessment
              </div>
              <div className="text-[2.5rem] font-black leading-none text-[#0f2744]">
                {subject.platformScore}
              </div>
              <div className="mb-2 text-[9px] font-semibold uppercase tracking-wider text-[#94a3b8]">
                {subject.platformScoreLabel}
              </div>

              <div className="mb-2 rounded-lg bg-[#f8fafc] px-3 py-2">
                <div className="text-[9px] font-semibold text-[#64748b]">
                  {subject.platformBreakdown.label}
                </div>
                <div className="text-lg font-extrabold text-[#1e3a5f]">
                  {subject.platformBreakdown.score}
                </div>
                <div className="text-[9px] text-[#94a3b8]">
                  {subject.platformBreakdown.detail}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                {subject.statusSteps.map((step, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium ${
                      i < 2
                        ? 'border-[#e5e7eb] bg-white text-[#64748b]'
                        : 'border-transparent bg-gradient-to-br from-[#ecfdf5] to-[#d1fae5] text-[#10b981]'
                    }`}
                  >
                    {i < 2 ? (
                      <Check className="h-3.5 w-3.5 text-[#10b981]" />
                    ) : (
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    )}
                    {step}
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Tutor Badge */}
            <div className="absolute -bottom-3 -left-4 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-[0_8px_25px_rgba(0,0,0,0.12)]">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#10b981] bg-gradient-to-br from-[#1e3a5f] to-[#7c3aed]">
                <span className="text-sm font-bold text-white">
                  {subject.tutor.name[0]}
                </span>
              </div>
              <div>
                <div className="text-[8px] font-semibold uppercase tracking-wide text-[#10b981]">
                  Your Expert
                </div>
                <div className="text-[11px] font-bold text-[#1e3a5f]">
                  {subject.tutor.name}
                </div>
              </div>
              <div className="flex items-center gap-0.5 rounded-full bg-gradient-to-br from-[#ecfdf5] to-[#d1fae5] px-2 py-1 text-[10px] font-bold text-[#059669]">
                <Check className="h-3 w-3" />
                {subject.tutor.stat}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
