'use client';

import { Check, ArrowRight, Star, RefreshCw, UserPlus } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface HeroDiagnosticMatchProps {
  subject: SubjectConfig;
}

export default function HeroDiagnosticMatch({ subject }: HeroDiagnosticMatchProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-5 py-10 md:grid-cols-[1fr_1.2fr] md:px-[50px] md:py-[40px]">
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="mb-4 text-[2rem] font-black leading-[1.1] text-[#0f2744] md:text-[2.8rem]">
            {subject.headline}{' '}
            <span className="bg-gradient-to-br from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              {subject.highlightText}
            </span>
          </h1>
          <p className="mb-5 text-[1.05rem] leading-[1.7] text-[#64748b]">
            {subject.subhead}
          </p>

          <ul className="mb-6 inline-block space-y-[6px] text-left">
            {subject.benefits.map((benefit, i) => (
              <li
                key={i}
                className="flex items-center gap-[10px] text-[0.95rem] font-medium text-[#1e3a5f]"
              >
                <Check className="h-5 w-5 flex-shrink-0 text-[#10b981]" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-[#10b981] to-[#059669] px-7 py-[14px] text-base font-bold text-white shadow-[0_6px_25px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-[3px] hover:shadow-[0_10px_35px_rgba(16,185,129,0.45)]"
            >
              {subject.ctaText}
              <ArrowRight className="h-5 w-5" />
            </a>
            <div className="flex items-center gap-2">
              <div className="flex gap-[2px] text-[#f59e0b]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-[13px] text-[#64748b]">
                <strong className="text-[#1e3a5f]">4.9/5</strong> from 11,500+ Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Right Visual - 3 Card Layout */}
        <div className="flex flex-wrap items-start justify-center gap-4">
          {/* Student Card */}
          <div className="w-[190px] flex-shrink-0 rounded-2xl bg-white p-[14px] shadow-[0_15px_50px_rgba(0,0,0,0.08)]">
            <div className="mb-[10px] text-[9px] font-bold uppercase tracking-[1px] text-[#10b981]">
              Your Student
            </div>
            <div className="mb-3 flex h-[160px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#f0f9ff] to-[#e0f2fe]">
              <span className="text-5xl">🎓</span>
            </div>
            <div className="mb-[6px] text-base font-extrabold text-[#0f2744]">
              {subject.student.name}
            </div>
            <div className="mb-[2px] text-[11px] text-[#64748b]">
              Dream School: {subject.student.dreamSchool}
            </div>
            <div className="mb-1 inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f1f5f9] px-[10px] py-[5px] text-[11px] font-semibold text-[#0f2744]">
              <span className="text-[13px] font-bold">{subject.student.targetScore}</span> Target
            </div>
            <div className="text-[10px] text-[#64748b]">
              <strong className="text-[#1e3a5f]">Test Date:</strong> {subject.student.testTimeline}
            </div>
            <div className="text-[10px] font-medium text-[#64748b]">
              Score Gap: {subject.student.scoreGap}
            </div>
          </div>

          {/* Assessment Card */}
          <div className="w-[220px] flex-shrink-0 rounded-2xl bg-white p-4 shadow-[0_15px_50px_rgba(0,0,0,0.08)]">
            <div className="mb-1 text-[11px] font-semibold tracking-[0.3px] text-[#1e3a5f]">
              {subject.name} Diagnostic
            </div>
            <div className="text-[3rem] font-black leading-none text-[#0f2744]">
              {subject.student.currentScore}
            </div>
            <div className="mb-3 text-[8px] font-bold uppercase tracking-[1.5px] text-[#64748b]">
              Current Score
            </div>

            <div className="flex flex-col gap-[5px]">
              {subject.diagnosticSteps.map((step, i) => {
                const isLast = i === subject.diagnosticSteps.length - 1;
                const isMatched = i === subject.diagnosticSteps.length - 2;
                const isComplete = i < subject.diagnosticSteps.length - 2;

                let stepClass = 'flex items-center gap-[6px] rounded-2xl border px-[10px] py-[6px] text-[10px] font-medium';
                if (isComplete) {
                  stepClass += ' border-[#d1fae5] bg-[#ecfdf5] text-[#059669]';
                } else if (isMatched) {
                  stepClass += ' border-[#10b981] bg-gradient-to-br from-[#ecfdf5] to-[#d1fae5] text-[#059669]';
                } else if (isLast) {
                  stepClass += ' border-[#a78bfa] bg-gradient-to-br from-[#f5f3ff] to-[#ede9fe] text-[#7c3aed]';
                } else {
                  stepClass += ' border-[#e5e7eb] bg-white text-[#64748b]';
                }

                return (
                  <div key={i} className={stepClass}>
                    {isComplete && <Check className="h-3 w-3 flex-shrink-0 text-[#10b981]" />}
                    {isMatched && <UserPlus className="h-3 w-3 flex-shrink-0 text-[#10b981]" />}
                    {isLast && <RefreshCw className="h-3 w-3 flex-shrink-0 text-[#7c3aed] animate-spin" />}
                    {step}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tutor Card */}
          <div className="w-[190px] flex-shrink-0 rounded-2xl bg-white p-[14px] shadow-[0_15px_50px_rgba(0,0,0,0.08)]">
            <div className="mb-[10px] text-[9px] font-bold uppercase tracking-[1px] text-[#7c3aed]">
              {subject.tutor.credential}
            </div>
            <div className="mb-3 flex h-[160px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#f0f9ff] to-[#e0f2fe]">
              <span className="text-5xl">👩‍🏫</span>
            </div>
            <div className="mb-[6px] text-base font-extrabold text-[#0f2744]">
              {subject.tutor.name}
            </div>
            <div className="mb-[6px] text-[11px] text-[#64748b]">
              {subject.tutor.school}
            </div>
            <div className="mb-[6px] inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f1f5f9] px-[10px] py-[5px] text-[11px] font-semibold text-[#0f2744]">
              <span className="text-[13px] font-bold">{subject.tutor.stat}</span> {subject.tutor.statLabel}
            </div>
            <div className="text-[10px] text-[#64748b]">
              <strong className="text-[#1e3a5f]">Students Tutored:</strong> 63
            </div>
            <div className="text-[10px] font-medium text-[#64748b]">
              Avg Score Gain: {subject.student.improvement}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
