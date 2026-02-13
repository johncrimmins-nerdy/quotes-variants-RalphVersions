'use client';

import { Check, ArrowRight, Star } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface HeroMatchCardsCompactProps {
  subject: SubjectConfig;
}

export default function HeroMatchCardsCompact({ subject }: HeroMatchCardsCompactProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f8fafc] to-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-4 px-4 py-4 md:grid-cols-[1fr_auto] md:gap-6 md:px-8 md:py-5">
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="mb-2 text-xl font-black leading-tight text-[#0f2744] md:text-[1.75rem]">
            {subject.headline}{' '}
            <span className="bg-gradient-to-br from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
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
              <strong className="text-[#1e3a5f]">4.9/5</strong> from 11,500+ Reviews
            </span>
          </div>
        </div>

        {/* Right Visual - Compact Match Cards */}
        <div className="hidden items-center justify-center gap-3 md:flex">
          {/* Tutor Card */}
          <div className="w-[160px] -rotate-3 rounded-2xl bg-white p-3 shadow-[0_12px_35px_rgba(0,0,0,0.1)] transition-transform hover:-translate-y-1">
            <div className="mb-1 text-[9px] font-bold uppercase tracking-[1px] text-[#7c3aed]">
              {subject.tutor.credential}
            </div>
            <div className="mb-2 h-[80px] overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="flex h-full items-center justify-center text-2xl">
                👩‍🏫
              </div>
            </div>
            <div className="text-xs font-bold text-[#1e3a5f]">
              {subject.tutor.name}
            </div>
            <div className="mb-1 text-[10px] font-medium text-[#64748b]">
              {subject.tutor.school}
            </div>
            <span className="inline-block rounded-full bg-[#f8fafc] px-2 py-1 text-[10px] font-semibold text-[#64748b]">
              <strong className="text-[#1e3a5f]">{subject.tutor.stat}</strong> {subject.tutor.statLabel}
            </span>
          </div>

          {/* Match Connector */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] text-sm font-bold text-white shadow-[0_4px_15px_rgba(16,185,129,0.4)]">
              +
            </div>
            <span className="text-[9px] font-bold uppercase tracking-[1px] text-[#10b981]">
              Match
            </span>
          </div>

          {/* Student Card */}
          <div className="w-[160px] rotate-3 rounded-2xl bg-white p-3 shadow-[0_12px_35px_rgba(0,0,0,0.1)] transition-transform hover:-translate-y-1">
            <div className="mb-1 text-[9px] font-bold uppercase tracking-[1px] text-[#10b981]">
              Success Story
            </div>
            <div className="mb-2 h-[80px] overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="flex h-full items-center justify-center text-2xl">
                🎓
              </div>
            </div>
            <div className="text-xs font-bold text-[#1e3a5f]">
              {subject.student.name}
            </div>
            <div className="mb-1 flex items-center gap-1">
              <span className="text-[11px] text-[#64748b] line-through">
                {subject.student.scoreBefore}
              </span>
              <span className="text-xs font-bold text-[#10b981]">→</span>
              <span className="text-[13px] font-extrabold text-[#10b981]">
                {subject.student.scoreAfter}
              </span>
            </div>
            <span className="inline-block rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] px-2 py-1 text-[10px] font-semibold text-white">
              {subject.student.improvement}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
